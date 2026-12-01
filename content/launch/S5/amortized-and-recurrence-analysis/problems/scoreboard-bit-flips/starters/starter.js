const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many bulb flips happen while the counter goes from 0 up to n, one step at a time.
// The numbers pass 2^53, so use BigInt.
function flipsFromZero(n) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
