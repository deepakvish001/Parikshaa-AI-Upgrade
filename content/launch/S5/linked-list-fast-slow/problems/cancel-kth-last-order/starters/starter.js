const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the order after order i (0 = none); orders are 1..n, and 1 <= k <= n.
// Remove the k-th order from the end by relinking; return the first order, or 0 if none is left.
function removeKthFromEnd(nxt, head, k) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
