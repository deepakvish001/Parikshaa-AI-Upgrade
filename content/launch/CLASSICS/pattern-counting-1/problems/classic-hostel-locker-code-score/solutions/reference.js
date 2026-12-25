const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [placed, misplaced].
function scoreGuess(secret, guess) {
  const balance = new Array(10).fill(0);
  let placed = 0, misplaced = 0;
  for (let i = 0; i < secret.length; i++) {
    const s = secret.charCodeAt(i) - 48, g = guess.charCodeAt(i) - 48;
    if (s === g) {
      placed++;
    } else {
      if (balance[s] < 0) misplaced++;
      balance[s]++;
      if (balance[g] > 0) misplaced++;
      balance[g]--;
    }
  }
  return [placed, misplaced];
}

console.log(scoreGuess(data[0], data[1]).join(" "));
