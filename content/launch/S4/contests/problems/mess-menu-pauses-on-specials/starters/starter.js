const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(BigInt);

// m, s and every number of a query [l, r, x] are BigInt. Return an array of BigInt answers.
function dishDays(m, s, queries) {
  // TODO: your code here
  return queries.map(() => 0n);
}

// read the input, solve, print
