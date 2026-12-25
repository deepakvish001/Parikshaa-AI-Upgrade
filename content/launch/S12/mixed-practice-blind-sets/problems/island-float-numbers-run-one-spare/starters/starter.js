const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] and parent[i] are for island i, 1-indexed. Return an array of the n answers.
function longestRuns(n, a, parent) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
