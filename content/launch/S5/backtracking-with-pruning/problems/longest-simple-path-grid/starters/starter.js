const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let best = -1;

// The path so far has length cells and ends at the cell p; its cells are marked used.
// Try every way to go on to E, keep the longest in best, and stop early when even all the
// free cells reachable from p cannot beat best.
function walk(p, length) {
  // TODO: your code here
}

// read the input, solve, print
