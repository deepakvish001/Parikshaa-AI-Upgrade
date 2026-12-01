const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// marks[i] is the mark on copy i, nxt[i] the copy after it (0 = none); copies are 1..n.
// Relink so every copy with marks < x comes first and the rest after, both in their old order.
// Return the first copy of the new pile.
function partitionCopies(marks, nxt, head, x) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
