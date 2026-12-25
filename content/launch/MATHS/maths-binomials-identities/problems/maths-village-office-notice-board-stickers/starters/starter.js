const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;


// q[i] is [n, m, g]. Return one answer for each, modulo 1000000007.
function boardPatterns(q) {
  // TODO: your code here
  return q.map(() => 0);
}

// read the input, solve, print
