const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] and v[i] belong to boat i, 0-indexed. Return an array of the borders.
function lowestBids(n, d, v) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
