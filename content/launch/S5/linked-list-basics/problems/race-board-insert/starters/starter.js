const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// tm[i] is the time of runner node i, nxt[i] the next node (0 = null).
// Link node into the list that starts at head, keeping times in increasing order;
// on a tie the new runner goes after the runners already there. Return the new head.
function insertSorted(tm, nxt, head, node) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
