const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the student behind student i (0 = none); students are 1..n.
// Return the student in the middle of the queue (the second middle when n is even).
function middleNode(nxt, head) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
