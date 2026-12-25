const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds pairs [l, r], 1-based. Return the number of local toppers of each.
function localToppers(d, votes, queries) {
  // TODO: your code here
  return queries.map(() => 0);
}

// read the input, solve, print
