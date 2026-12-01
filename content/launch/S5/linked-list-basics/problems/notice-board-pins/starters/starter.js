const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// val[i] and nxt[i] are the value and the next node of node i; node 0 is null.
let val = [0];
let nxt = [0];

// Make a new node with value v in front of the list that starts at head. Return the new head.
function pushFront(head, v) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
