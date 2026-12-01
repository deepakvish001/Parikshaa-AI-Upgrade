const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// orders: [l, r] in register order; an order needs one oven during [l, r).
// Handle orders by start time (equal starts in register order) and return how many are turned away.
function turnedAway(orders, k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
