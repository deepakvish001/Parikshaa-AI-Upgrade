const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the number of '#' cells in the grid g (an array of n strings of length m).
function countHash(g) {
  let total = 0;
  // TODO: your code here
  return total;
}

// Return the row (counting from 1) with the most '#' cells; on a tie, the first such row.
function bestRow(g) {
  let best = 0;
  // TODO: your code here
  return best;
}

const n = Number(data[0]);
const g = data.slice(2, 2 + n);
process.stdout.write(countHash(g) + " " + bestRow(g) + "\n");
