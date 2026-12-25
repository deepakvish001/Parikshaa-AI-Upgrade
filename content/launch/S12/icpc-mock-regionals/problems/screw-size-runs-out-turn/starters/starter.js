const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[0] is the number of screws of size 1. Return the m probabilities mod 998244353.
function runOutChances(c) {
  // TODO: your code here
  return c.map(() => 0);
}

// read the input, solve, print
