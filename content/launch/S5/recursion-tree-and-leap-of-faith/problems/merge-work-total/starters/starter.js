const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return [work(m), work(m + 1)] as BigInt, using workPair(m / 2n).
// n goes up to 10^17, above 2^53, so use BigInt (1n, 2n, ...), not Number.
function workPair(m) {
  // TODO: your code here
  return [0n, 0n];
}

// Return work(n): the total merging work to sort a pile of n sheets.
function mergeWork(n) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
