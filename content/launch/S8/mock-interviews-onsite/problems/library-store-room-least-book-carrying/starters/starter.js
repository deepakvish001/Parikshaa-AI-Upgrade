const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays are 1-indexed; parent[i] and length[i] are set for i >= 2. Return [branch, cost].
function bestBranch(crates, parent, length) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
