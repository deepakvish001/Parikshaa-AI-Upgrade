const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// t is a BigInt. Return [row, column, direction letter, turns as BigInt].
function robotReport(grid, t) {
  // TODO: your code here
  return [1, 1, "E", 0n];
}

// read the input, solve, print
