const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// g[m] is the number of all arrangements of m students; g[0] is 1. Return the answers for 1..n.
function twoGangs(n, g) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
