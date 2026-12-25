const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// grid has r rows of c colours. Return true or false.
function isStriped(r, c, grid) {
  for (let i = 1; i < r; i++) {
    for (let j = 1; j < c; j++) {
      if (grid[i][j] !== grid[i - 1][j - 1]) return false;
    }
  }
  return true;
}

const [r, c] = data;
const grid = [];
for (let i = 0; i < r; i++) grid.push(data.slice(2 + i * c, 2 + (i + 1) * c));
console.log(isStriped(r, c, grid) ? "YES" : "NO");
