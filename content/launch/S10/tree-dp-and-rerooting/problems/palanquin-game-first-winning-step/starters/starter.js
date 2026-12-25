const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Road i joins u[i] and v[i]. Return an array: the answers for villages 1..n.
function firstWinningStep(n, u, v) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
