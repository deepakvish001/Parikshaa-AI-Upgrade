const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// q[i] is [n, r]. Return one answer for each, modulo 1000000007.
function sackPiles(q) {
  // TODO: your code here
  return q.map(() => 0);
}

// read the input, solve, print
