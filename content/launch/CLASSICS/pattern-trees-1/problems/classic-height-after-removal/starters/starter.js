const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[v] and right[v] are the next stations (0 for none). Return one answer per query.
function closedHeights(n, left, right, queries) {
  // TODO: your code here
  return queries.map(() => 0);
}

// read the input, solve, print
