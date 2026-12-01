const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the next node of node i; node 0 is null.
// Remove the node at position p (1 = the head) and return the head of the list after it.
function deleteAt(nxt, head, p) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
