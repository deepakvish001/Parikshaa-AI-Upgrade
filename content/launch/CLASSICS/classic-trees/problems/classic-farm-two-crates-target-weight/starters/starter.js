const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Nodes 1..n, root 1, 0 means no child. Return [light, heavy] or [0, 0].
function twoCrates(n, val, left, right, k) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
