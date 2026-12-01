const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the total minutes for a bundle of n sheets:
// work(0) = 0, and work(n) = n + work(floor(n / 2)) + work(floor(n / 3)) + work(floor(n / 6)) for n >= 1.
// n fits in a Number, but the answer can pass 2^53, so return a BigInt.
function work(n) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
