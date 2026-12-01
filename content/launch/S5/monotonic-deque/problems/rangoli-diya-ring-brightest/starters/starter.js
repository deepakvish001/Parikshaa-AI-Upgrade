const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return n values: entry s is the brightest diya among s, s + 1, ..., s + k - 1, going round the circle
// (after the last diya comes diya 0 again).
// Suggested: walk the circle twice with a virtual index i, and keep an Int32Array deque of virtual indices.
function arcMax(b, k) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
