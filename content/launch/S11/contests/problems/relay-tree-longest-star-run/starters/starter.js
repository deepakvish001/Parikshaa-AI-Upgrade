const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] for i = 1..n-1 is the parent (0-based) of station i. Return n lengths.
function longestRuns(n, parent, c) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
