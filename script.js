
const historyList = document.getElementById("history");
const clickSound = new Audio("click.mp3");
const btn = document.getElementById("btn");
const colorSpan = document.getElementById("color");
const modeSelect = document.getElementById("mode");
const copyBtn = document.getElementById("copy");
const themeToggle = document.getElementById("toggle-theme");

// Named colors list
const namedColors = [
  "red", "blue", "green", "orange", "purple", "pink",
  "teal", "yellow", "cyan", "magenta", "lime", "maroon"
];

// Generate random color
function getRandomColor(mode) {
  if (mode === "hex") {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  } else if (mode === "rgb") {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
  } else if (mode === "named") {
    const randomIndex = Math.floor(Math.random() * namedColors.length);
    return namedColors[randomIndex];
  }
}

// Flip color on click
btn.addEventListener("click", () => {
  const mode = modeSelect.value;
  const newColor = getRandomColor(mode);

  // Change color
  document.body.style.backgroundColor = newColor;
  colorSpan.textContent = newColor;

  // Add to history
  const li = document.createElement("li");
  li.textContent = newColor;
  historyList.prepend(li); // Add to top

  // Limit history to 5 items
  if (historyList.childElementCount > 5) {
    historyList.removeChild(historyList.lastChild);
  }

  // Play sound
  clickSound.play();
});


// Copy to clipboard
copyBtn.addEventListener("click", () => {
  const color = colorSpan.textContent;
  navigator.clipboard.writeText(color).then(() => {
    alert(`✅ Copied: ${color}`);
  });
});

// Toggle dark/light mode
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});
