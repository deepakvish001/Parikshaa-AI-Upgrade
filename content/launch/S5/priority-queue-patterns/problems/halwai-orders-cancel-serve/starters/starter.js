const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

// Orders get ids 1, 2, 3, ... in the order they are added.

// A new order for x rupees arrives.
function addOrder(x) {
  // TODO: your code here
}

// Cancel order oid; if it was already served or cancelled, nothing happens.
function cancelOrder(oid) {
  // TODO: your code here
}

// Serve the active order with the largest amount (smaller id on a tie) and return its id,
// or return -1 if no order is active. Suggested: a heap (in an array) with lazy deletion.
function serveNext() {
  // TODO: your code here
  return 0;
}

// Return how many orders are neither served nor cancelled.
function activeCount() {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
