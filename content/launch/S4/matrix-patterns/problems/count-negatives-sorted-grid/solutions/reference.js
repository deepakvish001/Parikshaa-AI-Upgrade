const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
// Cell (i, j) is token 2 + i * m + j.
const at = (i, j) => Number(data[2 + i * m + j]);
// Staircase from the bottom-left corner. Rows fall to the right, columns fall downwards.
let i = n - 1, j = 0, count = 0;
while (i >= 0 && j < m) {
  if (at(i, j) < 0) {
    count += m - j; // this cell and everything to its right are negative
    i--;
  } else {
    j++; // nothing above this cell in column j is negative
  }
}
process.stdout.write(count + "\n");
