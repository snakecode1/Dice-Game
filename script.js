'use strict';

const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

const score0El = document.querySelector('#score--0');
const score1El = document.querySelector('#score--1');
const diceEl = document.querySelector('.dice');

const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

const currentScore0 = document.querySelector('#current--0');
const currentScore1 = document.querySelector('#current--1');

// document.getElementById("score--1")
let scores, currentScore, activePlayer, playing;

const init = () => {
  // starting conditions
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  score0El.textContent = 0;
  score1El.textContent = 0;
  currentScore0.textContent = 0;
  currentScore1.textContent = 0;

  diceEl.classList.add('hidden');
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');

  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');
};
init();

const switchPlayer = () => {
  // switch to next player
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

btnRoll.addEventListener('click', () => {
  if (playing) {
    // let randomDice = Math.floor(Math.random() * 6 + 1);
    let randomDice = Math.trunc(Math.random() * 6 + 1);

    // diceEl.src = 'dice-' + randomDice + '.png';
    diceEl.src = `dice-${randomDice}.png`;
    diceEl.classList.remove('hidden');

    // check for rolled 1
    if (randomDice !== 1) {
      // Add dice to current score
      currentScore += randomDice;
      // if () {

      // }
      document.getElementById(`score--${activePlayer}`).textContent =
        currentScore;
    } else {
      // switch to next player
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', () => {
  if (playing) {
    // 1. Add current score to active player's score
    scores[activePlayer] += currentScore;
    // scores[1] = scores[1] + currentScore
    document.getElementById(`current--${activePlayer}`).textContent =
      scores[activePlayer];
  }
  // 2. check if player's score is >= 100
  if (scores[activePlayer] >= 100) {
    // Finish the Game
    playing = false;
    diceEl.classList.add('hidden');

    document
      .querySelector(`.player--${activePlayer}`)
      .classList.add('player--winner');
    document
      .querySelector(`.player--${activePlayer}`)
      .classList.remove('player--active');
  } else {
    // switch to the next player
    switchPlayer();
  }
});

btnNew.addEventListener('click', init);
