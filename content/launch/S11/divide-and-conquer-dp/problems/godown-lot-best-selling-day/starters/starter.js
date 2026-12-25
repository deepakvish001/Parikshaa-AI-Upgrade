const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price[0..n-1], fee[0..n-2]. Return the 1-based selling day of each arrival day.
function bestDays(n, price, fee) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
