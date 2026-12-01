const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many R beads are among the first p beads of N(k), for 0 <= p <= 2^k - 1.
// p can be close to 2^60, above 2^53: use BigInt for p (1n << BigInt(k - 1), ...).
function redPrefix(k, p) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
