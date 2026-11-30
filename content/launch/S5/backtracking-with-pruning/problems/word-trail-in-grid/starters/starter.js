const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const STEPS = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // up, down, left, right: side neighbours only

// Can word[k..] be traced starting at cell (i, j)? Cells on the trail so far hold "#".
// Mark (i, j) with "#" before you go to a neighbour, and put its letter back afterwards.
function traceFrom(grid, word, k, i, j) {
  // TODO: your code here
  return false;
}

// have[ch] is how many times letter ch is in the grid. Try every start cell with traceFrom.
function hasTrail(grid, word, have) {
  // TODO: your code here
  return false;
}

// read the input, solve, print
