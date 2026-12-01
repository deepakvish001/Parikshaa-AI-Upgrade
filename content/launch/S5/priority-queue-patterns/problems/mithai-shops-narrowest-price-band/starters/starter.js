const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// shops[j] is the sorted array of prices of shop j (every shop has at least one price).
// Return [lo, hi, count]: the narrowest band [lo, hi] that holds a price from every shop
// (the smallest lo on ties), and how many different lo give that same narrowest width.
// JavaScript has no priority queue: write a small min-heap.
function narrowestBand(shops) {
  // TODO: your code here
  return [0, 0, 0];
}

// read the input, solve, print
