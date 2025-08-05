let balance = parseInt(localStorage.getItem("coinBalance")) || 1000;
document.getElementById("coinBalance").innerText = balance;

let countdown = 60;
let bets = [];

function updateCountdown() {
  countdown--;
  document.getElementById("countdown").innerText = countdown;
  if (countdown <= 0) {
    drawResult();
    countdown = 60;
  }
}
setInterval(updateCountdown, 1000);

function placeBet(type, multiplier) {
  const betAmount = parseInt(document.getElementById("betAmount").value);
  if (balance >= betAmount) {
    bets.push({ type, amount: betAmount, multiplier });
    balance -= betAmount;
    localStorage.setItem("coinBalance", balance);
    document.getElementById("coinBalance").innerText = balance;
    alert("Bet placed: " + type + " for " + betAmount);
  } else {
    alert("Insufficient balance!");
  }
}

function drawResult() {
  const number = Math.floor(Math.random() * 10);
  const color = (number === 0 || number === 5) ? "Violet" : number % 2 === 0 ? "Red" : "Green";
  const size = number >= 5 ? "Big" : "Small";
  const parity = number % 2 === 0 ? "Even" : "Odd";

  let resultText = `Result: ${number} (${color}, ${size}, ${parity})`;
  document.getElementById("result").innerText = resultText;

  let win = 0;
  bets.forEach(bet => {
    if (
      bet.type === number ||
      bet.type === color ||
      bet.type === size ||
      bet.type === parity
    ) {
      win += bet.amount * bet.multiplier;
    }
  });

  balance += win;
  localStorage.setItem("coinBalance", balance);
  document.getElementById("coinBalance").innerText = balance;

  const historyList = document.getElementById("historyList");
  const item = document.createElement("li");
  item.innerText = resultText;
  historyList.prepend(item);

  bets = [];
}