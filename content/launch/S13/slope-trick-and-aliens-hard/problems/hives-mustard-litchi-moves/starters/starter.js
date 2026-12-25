const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the list of the best incomes for 0, 1, ..., n - 1 moves.
function allMoves(n, mustard, litchi) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
