const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many tumbler moves happen while n tumblers are placed,
// starting with a shelf of c slots that grows by k slots at every change.
// The answer can pass 2^53, so use BigInt.
function totalMoves(n, c, k) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
