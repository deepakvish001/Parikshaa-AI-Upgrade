const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);


// p is a number; queries is an array of [n, k] as BigInt. Return [hour, minute] for each.
function clockReadings(p, queries) {
  // TODO: your code here
  return queries.map(() => [0, 0]);
}

// read the input, solve, print
