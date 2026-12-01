const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the smallest whole fee per push that keeps the piggy bank at 0 or more after every
// one of the n pushes (array starts with capacity c, grows f times when full).
// n and c pass 2^53, so use BigInt.
function fairFee(n, c, f) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
