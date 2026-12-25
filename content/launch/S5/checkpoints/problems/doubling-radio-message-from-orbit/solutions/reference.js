const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the letter at position m of the message after k rounds.
function signalLetter(k, m) {
  let flipped = false;
  while (true) {
    const middle = 1 << (k - 1);
    if (m === middle) break;
    if (m > middle) {
      m -= middle;
      flipped = !flipped;
    }
    k--;
  }
  const letter = String.fromCharCode(96 + k);
  return flipped ? letter.toUpperCase() : letter;
}

console.log(signalLetter(data[0], data[1]));
