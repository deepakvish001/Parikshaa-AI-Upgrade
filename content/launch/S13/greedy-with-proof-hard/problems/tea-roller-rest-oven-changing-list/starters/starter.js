const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Batches are 0-based in a, r, b; changes holds 1-based numbers. Return the q answers.
function ovenTimes(n, a, r, b, changes) {
  // TODO: your code here
  return new Array(changes.length).fill(0);
}

// read the input, solve, print
