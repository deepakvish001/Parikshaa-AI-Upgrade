const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// due[i] and price[i] belong to order i (0-based). Return the n answers.
function lowestPrices(n, due, price) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
