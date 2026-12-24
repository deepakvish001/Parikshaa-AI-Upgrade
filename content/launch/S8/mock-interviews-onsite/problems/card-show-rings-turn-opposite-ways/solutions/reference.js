const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Update grid (an array of rows) after k whistles and return it.
function turnCards(grid, k) {
  const n = grid.length, m = grid[0].length;
  for (let d = 0; d < Math.min(n, m) / 2; d++) {
    const cells = [];
    for (let c = d; c < m - d; c++) cells.push([d, c]);
    for (let r = d + 1; r < n - d; r++) cells.push([r, m - 1 - d]);
    for (let c = m - 2 - d; c >= d; c--) cells.push([n - 1 - d, c]);
    for (let r = n - 2 - d; r > d; r--) cells.push([r, d]);
    const len = cells.length;
    const vals = cells.map(([r, c]) => grid[r][c]);
    const shift = d % 2 === 0 ? k % len : (len - (k % len)) % len;
    for (let i = 0; i < len; i++) {
      const [r, c] = cells[(i + shift) % len];
      grid[r][c] = vals[i];
    }
  }
  return grid;
}

const [n, m, k] = data;
const grid = [];
for (let r = 0; r < n; r++) grid.push(data.slice(3 + r * m, 3 + (r + 1) * m));
console.log(turnCards(grid, k).map((row) => row.join(" ")).join("\n"));
