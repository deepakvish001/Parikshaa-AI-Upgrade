const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[1..n] are the designs, queries holds [l, r]. Return one score a query.
function steadyScores(n, c, queries) {
  // TODO: your code here
  return queries.map(() => 0);
}

// read the input, solve, print
