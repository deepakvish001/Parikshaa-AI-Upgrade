const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// value[1..n]; each need is [u, w]: u needs w. Return the answers for 1..n as an array.
function forcedPlans(n, value, needs) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
