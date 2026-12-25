const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h holds the heights from left to right. Return the pole numbers (from 1), 0 for none.
function wirePoles(h, d) {
  // TODO: your code here
  return new Array(h.length).fill(0);
}

// read the input, solve, print
