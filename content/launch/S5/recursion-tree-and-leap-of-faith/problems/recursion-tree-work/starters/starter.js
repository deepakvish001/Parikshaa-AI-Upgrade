const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007n;

// Return the total work of the whole tree for one task of size n, modulo MOD.
// n goes up to 10^18, above 2^53, so use BigInt for n.
function treeCost(a, b, c, n) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
