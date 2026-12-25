const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] for i = 1..n. Return [pairs that collide, sum of their collision minutes].
// Both stay below 2^53, so ordinary numbers are exact.
function collisionSums(n, to) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
