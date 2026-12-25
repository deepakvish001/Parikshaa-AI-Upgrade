const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// p is prime. Return the number of pairs i < j for every signal 0..p-1, modulo MOD.
function signalCounts(p, keys) {
  // TODO: your code here
  return new Array(p).fill(0);
}

// read the input, solve, print
