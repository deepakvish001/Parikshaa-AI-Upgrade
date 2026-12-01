const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the person behind person i (0 = none); people are 1..n.
// Return the k-th person from the back of the line, or 0 if the line has fewer than k people.
function kthFromEnd(nxt, head, k) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
