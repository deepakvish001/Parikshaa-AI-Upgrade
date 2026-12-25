const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// orders[i] = [k, l, r, b], k = 1 is fill and k = 2 is drain. Return the q totals.
function totalsWithoutOne(h, orders) {
  // TODO: your code here
  return orders.map(() => 0);
}

// read the input, solve, print
