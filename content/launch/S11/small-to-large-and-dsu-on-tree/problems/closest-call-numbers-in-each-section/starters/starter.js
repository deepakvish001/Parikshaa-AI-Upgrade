const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and num[i] are for sections 1..n (index 0 unused). Return [d, k] for each of 1..n.
function closestPairs(n, parent, num) {
  // TODO: your code here
  return Array.from({ length: n }, () => [0, 0]);
}

// read the input, solve, print
