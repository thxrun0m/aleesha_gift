const confettiLayer = document.getElementById("confettiLayer");
const giftButton = document.getElementById("giftButton");
const surpriseMessage = document.getElementById("surpriseMessage");
const celebrateButton = document.getElementById("celebrateButton");
const musicButton = document.getElementById("musicButton");
const birthdayMusic = document.getElementById("birthdayMusic");

const confettiColours = ["#ff75a8", "#ffd66e", "#9b8af6", "#72d6c3", "#ff9e78", "#ffffff"];

function celebrate(amount = 85) {
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = confettiColours[Math.floor(Math.random() * confettiColours.length)];
    piece.style.animationDuration = `${2.4 + Math.random() * 2.5}s`;
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    confettiLayer.appendChild(piece);
    window.setTimeout(() => piece.remove(), 5500);
  }
}

giftButton.addEventListener("click", () => {
  giftButton.classList.add("open");
  surpriseMessage.hidden = false;
  giftButton.setAttribute("aria-label", "Birthday gift opened");

  celebrate(120);

  // Automatically play birthday music
  startMelody();
});

celebrateButton.addEventListener("click", () => {
  celebrate(110);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// A tiny original melody is synthesised in the browser; no music file or download is needed.
let audioContext = null;
let musicTimer = null;
let noteIndex = 0;
let musicPlaying = false;
const melody = [
  [523.25, 0.18], [523.25, 0.18], [587.33, 0.35],
  [523.25, 0.35], [698.46, 0.35], [659.25, 0.55],

  [523.25, 0.18], [523.25, 0.18], [587.33, 0.35],
  [523.25, 0.35], [783.99, 0.35], [698.46, 0.55],

  [523.25, 0.18], [523.25, 0.18], [1046.5, 0.35],
  [880, 0.35], [698.46, 0.35], [659.25, 0.35],
  [587.33, 0.55],

  [932.33, 0.18], [932.33, 0.18], [880, 0.35],
  [698.46, 0.35], [783.99, 0.35], [698.46, 0.55]
];

function playNote(frequency, duration) {
  if (!audioContext || frequency === 0) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.075, audioContext.currentTime + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration + 0.03);
}

function startMelody() {
  if (musicPlaying) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    musicLabel.textContent = "Music unavailable";
    return;
  }
  audioContext = audioContext || new AudioContextClass();
  audioContext.resume();
  musicPlaying = true;
  musicButton.classList.add("playing");
  musicButton.setAttribute("aria-pressed", "true");
  musicLabel.textContent = "Pause music";
  const tick = () => {
    const [frequency, duration] = melody[noteIndex];
    playNote(frequency, duration);
    noteIndex = (noteIndex + 1) % melody.length;
    musicTimer = window.setTimeout(tick, duration * 1000 + 70);
  };
  tick();
}

function stopMelody() {
  musicPlaying = false;
  window.clearTimeout(musicTimer);
  if (audioContext) audioContext.suspend();
  musicButton.classList.remove("playing");
  musicButton.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Play music";
}

musicButton.addEventListener("click", () => {
  if (musicPlaying) stopMelody();
  else startMelody();
});

window.addEventListener("load", () => celebrate(55), { once: true });
