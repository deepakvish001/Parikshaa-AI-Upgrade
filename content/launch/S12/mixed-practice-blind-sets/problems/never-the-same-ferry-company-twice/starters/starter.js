const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// routes is a list of [u, v, c, w]. Return the times for islands 2..n.
function quickest(n, routes) {
  // TODO: your code here
  return new Array(n - 1).fill(-1);
}

// read the input, solve, print
