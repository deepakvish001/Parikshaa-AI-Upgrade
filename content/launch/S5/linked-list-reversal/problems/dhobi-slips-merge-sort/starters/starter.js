const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// val[i] is the room number on slip i, nxt[i] the next slip (0 = none). Sort the chain from head by room
// number with merge sort, by relinking (no arrays of slips); equal room numbers keep their order. Return the new head.
function sortList(val, nxt, head) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
