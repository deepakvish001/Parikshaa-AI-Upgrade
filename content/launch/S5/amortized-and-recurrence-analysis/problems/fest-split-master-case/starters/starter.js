const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return -1 if a < b^d, 0 if a == b^d, 1 if a > b^d.
// a and b can pass 2^53, so use BigInt for them.
function compareWithPower(a, b, d) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
