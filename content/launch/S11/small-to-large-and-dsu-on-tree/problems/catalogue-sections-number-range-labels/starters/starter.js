const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and num[i] are for sections 1..n (index 0 unused). Return the answers of 1..n.
function rangeCounts(n, parent, num) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
