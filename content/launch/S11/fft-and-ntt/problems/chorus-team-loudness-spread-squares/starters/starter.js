const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// Return for k = 1..n the sum of (max - min)^2 over all k singers, modulo MOD.
function spreadTotals(a) {
  // TODO: your code here
  return new Array(a.length).fill(0);
}

// read the input, solve, print
