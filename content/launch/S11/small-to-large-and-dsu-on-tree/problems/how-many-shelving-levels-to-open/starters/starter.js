const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent and value are 1-indexed; parent[1] is 0. Return [total, levels] for rooms 1..n.
function openLevels(n, parent, value) {
  // TODO: your code here
  return new Array(n).fill([0, 1]);
}

// read the input, solve, print
