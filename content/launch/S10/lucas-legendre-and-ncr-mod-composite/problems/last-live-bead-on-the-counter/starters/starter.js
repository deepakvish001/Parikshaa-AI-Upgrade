const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);


// queries is an array of [n, k] as BigInt. Return [zeros, digit] for each.
function lastBeads(b, queries) {
  // TODO: your code here
  return queries.map(() => [0, 0]);
}

// read the input, solve, print
