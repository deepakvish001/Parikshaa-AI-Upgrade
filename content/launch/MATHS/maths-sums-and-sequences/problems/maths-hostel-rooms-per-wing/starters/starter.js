const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a has the students of the n wings. The answers can pass 2^53: return [rooms, emptyBeds] as BigInt.
function roomsNeeded(n, k, a) {
  // TODO: your code here
  return [0n, 0n];
}

// read the input, solve, print
