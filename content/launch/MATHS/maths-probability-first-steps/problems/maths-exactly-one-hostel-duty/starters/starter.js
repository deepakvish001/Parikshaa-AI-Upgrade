const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function gcdOf(x, y) {
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

// Return [p, q]: the probability of exactly one duty.
function oneDuty(L, R, a, b) {
  // TODO: your code here
  return [0, 1];
}

// read the input, solve, print
