const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[t], b[u] are the stall counts. Return the 2^k totals modulo 998244353.
function fairSplit(k, d, a, b) {
  // TODO: your code here
  return new Array(1 << k).fill(0);
}

// read the input, solve, print
