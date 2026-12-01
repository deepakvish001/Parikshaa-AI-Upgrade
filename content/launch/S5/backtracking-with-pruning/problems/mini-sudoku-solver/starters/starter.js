const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let grid; // 0 for an empty cell, else the digit 1..6
let rowUsed, colUsed, boxUsed; // bit d set when digit d is already in that row / column / box

// Boxes are 2 rows by 3 columns.
function boxOf(r, c) {
  // TODO: your code here
  return 0;
}

// left empty cells remain. Fill them all so that every row, column and box has 1..6 once.
// Return true when the grid is complete (it is then left filled in).
function fillGrid(left) {
  // TODO: your code here
  return false;
}

// read the input, solve, print
