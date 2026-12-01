const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// prices[i] is the i-th bill in rupees. Each of the k coupons halves one bill, rounding down,
// and several coupons may go on the same bill. Return the smallest total to pay.
// JavaScript has no priority queue: write a small max-heap.
function leastTotal(prices, k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
