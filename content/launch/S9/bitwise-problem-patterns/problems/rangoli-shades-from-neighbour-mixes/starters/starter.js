const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] is the XOR of shades i and i+1 (0-indexed). Return the n shades.
function restoreRow(n, d) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
