const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// money[i] belongs to shop i+1. Return n counts.
function stopsFromEach(n, money) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
