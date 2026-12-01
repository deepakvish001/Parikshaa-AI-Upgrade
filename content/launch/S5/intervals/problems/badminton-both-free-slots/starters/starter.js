const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a, b: clean lists of free slots [l, r), each sorted, no overlap, no touch inside one list.
// Return the common slots [lo, hi] in time order.
function commonSlots(a, b) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
