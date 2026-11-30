const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Rows 0 .. r - 1 already have a queen: colOf[i] is its column, and colUsed, d1 (index r + c) and
// d2 (index r - c + n - 1) mark the columns and diagonals they attack.
// Try every safe column c in row r, from left to right. When every row has a queen, copy colOf into
// first if first is still empty.
// Return how many boards this call finds.
function placeQueens(r, n, colOf, colUsed, d1, d2, first) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
