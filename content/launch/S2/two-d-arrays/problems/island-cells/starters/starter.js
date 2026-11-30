const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Up, down, left, right as (row change, column change).
const DR = [-1, 1, 0, 0];
const DC = [0, 0, -1, 1];

// Return how many '#' cells have no '#' among their 4 neighbours (up, down, left, right).
// Cells outside the map do not count as neighbours.
function countLone(g) {
  // TODO: your code here
  return 0;
}

// Return how many '#' cells are in the first or last row or the first or last column.
function countBorder(g) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const g = [];
for (let r = 0; r < n; r++) g.push(data[2 + r]);
process.stdout.write(countLone(g) + " " + countBorder(g) + "\n");
