const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Keep the digits as linked lists: real nodes, or an array pool (val[k], nxt[k], -1 = none).
const val = new Int32Array(1 << 19);
const nxt = new Int32Array(1 << 19);

// a and b are the heads of two digit lists, units digit first.
// Return the head of a new list with the digits of a + b, units digit first.
function addLists(a, b) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
