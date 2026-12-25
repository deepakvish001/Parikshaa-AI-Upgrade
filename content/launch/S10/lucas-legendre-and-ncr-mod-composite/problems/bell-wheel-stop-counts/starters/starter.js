const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is a BigInt and p is a number. Return p BigInt counts.
function stopCounts(n, p) {
  // TODO: your code here
  return new Array(p).fill(0n);
}

// read the input, solve, print
