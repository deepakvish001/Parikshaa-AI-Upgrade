const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent and year are 1-indexed; parent[1] is 0. Return the counts for racks 1..n.
function farEnoughPairs(n, parent, year) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
