const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return the k-th smallest combo price a[i] + b[j] (k = 1 is the cheapest), counting all
// n * m combos, equal prices included. The menus a and b are not sorted.
// Suggested: sort both (with a number comparator), then a min-heap of [price, i, j].
function kthCheapest(a, b, k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
