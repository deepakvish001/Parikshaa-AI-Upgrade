const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[1..n] are the colour sets, queries holds [l, r]. Return one count a query.
function shadeCounts(n, a, queries) {
  // TODO: your code here
  return queries.map(() => 0);
}

// read the input, solve, print
