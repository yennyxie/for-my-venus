function startSite() {
  const music = document.getElementById("bg-music");
  music.play();
  window.location.href = "letters.html";
}

function unlockLetter() {
  const password = prompt("Enter the password:");
  if (password === "0922") {
    window.location.href = "letter1.html";
  } else {
    alert("That's not the right password.");
  }
}
