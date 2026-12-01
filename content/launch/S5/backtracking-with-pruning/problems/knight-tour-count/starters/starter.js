const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const DR = [-2, -2, -1, -1, 1, 1, 2, 2];
const DC = [-1, 1, -2, 2, -2, 2, -1, 1];

// The knight stands on (r, c); left free squares are still unvisited.
// Return how many ways it can visit all of them, each exactly once.
// Mark on the way down, unmark on the way back, and stop early at a dead square.
function countTours(r, c, left) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
