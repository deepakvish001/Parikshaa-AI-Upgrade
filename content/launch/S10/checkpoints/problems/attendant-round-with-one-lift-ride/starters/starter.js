const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges is a list of [u, v]. Return n answers, for the desk at 1, 2, ..., n.
function leastWalk(n, edges, waiting) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
