const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let n = 0;
let full = 0;
const freeMask = []; // bit c of freeMask[r] is set when cell (r, c) is '.'

// Rows 0 .. row - 1 already hold a queen each. Bit c of cols / diag1 / diag2 is set when
// column c of this row is attacked. Return how many ways rows row .. n - 1 can be finished.
// Blocked cells do not stop attacks.
function countPlacements(row, cols, diag1, diag2) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
