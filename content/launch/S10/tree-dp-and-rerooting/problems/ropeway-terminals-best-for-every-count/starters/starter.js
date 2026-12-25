const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Track i joins u[i] and v[i]; a[i] for one terminal end, b[i] for two. Return n + 1 numbers.
function terminalEarnings(n, u, v, a, b) {
  // TODO: your code here
  return new Array(n + 1).fill(0);
}

// read the input, solve, print
