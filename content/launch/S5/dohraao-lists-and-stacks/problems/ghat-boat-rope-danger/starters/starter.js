const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// For every day d, return how many days after d the level is first MORE than a[d] + c,
// or -1 if that never happens in the record. The whole call must be O(n log n) or faster.
function daysToDanger(a, c) {
  // TODO: your code here
  return new Array(a.length).fill(0);
}

// read the input, solve, print
