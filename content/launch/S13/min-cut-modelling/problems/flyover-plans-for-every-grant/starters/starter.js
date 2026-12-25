const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// gain[1..n], km[1..n]; rules: array of [u, v]. Return the array of answers.
function bestTotals(n, gain, km, rules, grants) {
  // TODO: your code here
  return grants.map(() => 0);
}

// read the input, solve, print
