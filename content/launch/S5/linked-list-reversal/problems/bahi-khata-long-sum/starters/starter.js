const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// val[i] is the digit on slip i, nxt[i] the next slip (0 = none); both numbers start with the most
// significant digit. Make the slips of the sum in the unused slots freeSlot, freeSlot + 1, ... and return
// the first slip of the sum, most significant digit first. Do not turn the numbers into integers.
function addLists(val, nxt, headA, headB, freeSlot) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
