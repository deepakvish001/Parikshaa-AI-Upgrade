const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;


// a, b: wishes of rows and columns. cells: [row, column], 1-based. Return k counts.
function waysAfterEach(a, b, cells) {
  // TODO: your code here
  return cells.map(() => 0);
}

// read the input, solve, print
