let secretNumber = Math.floor(Math.random() * 100) + 1; // random number 1-100
let attempts = 0;

const guessInput = document.getElementById('guessInput');
const feedback = document.getElementById('feedback');
const attemptsDisplay = document.getElementById('attempts');

function checkGuess() {
  const userGuess = Number(guessInput.value);
  attempts++;
  attemptsDisplay.textContent = `Attempts: ${attempts}`;

  if(userGuess === secretNumber) {
    feedback.textContent = `🎉 Congratulations! You guessed it in ${attempts} attempts.`;
    feedback.style.color = 'green';
  } else if(userGuess < secretNumber) {
    feedback.textContent = "⬆️ Too low! Try a higher number.";
    feedback.style.color = 'red';
  } else if(userGuess > secretNumber) {
    feedback.textContent = "⬇️ Too high! Try a lower number.";
    feedback.style.color = 'red';
  }

  guessInput.value = '';
  guessInput.focus();
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsDisplay.textContent = 'Attempts: 0';
  feedback.textContent = '';
  guessInput.value = '';
  guessInput.focus();
}
