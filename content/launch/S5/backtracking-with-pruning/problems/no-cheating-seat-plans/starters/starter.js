const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let masks = [];  // masks[i]: the good student patterns of row i (bit j = seat j)
let rest = [];   // rest[i]: the most students rows i..r-1 can hold, each row on its own

// Count the ways to seat left more students in rows i, i+1, ..., when row i-1 uses pattern prev.
function countRows(i, prev, left) {
  // TODO: your code here
  return 0;
}

// Build masks and rest for this hall, then return countRows(0, 0, m).
function countSeatings(hall, m) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
