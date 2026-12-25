const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Change the patch of (row, col) to colour and return the grid.
function repaint(grid, row, col, colour) {
  const old = grid[row][col];
  if (old === colour) return grid;
  const rows = grid.length;
  const cols = grid[0].length;
  grid[row][col] = colour;
  const todo = [[row, col]];
  while (todo.length > 0) {
    const [r, c] = todo.pop();
    for (const [nr, nc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === old) {
        grid[nr][nc] = colour;
        todo.push([nr, nc]);
      }
    }
  }
  return grid;
}

const rows = data[0];
const cols = data[1];
const grid = [];
for (let i = 0; i < rows; i++) grid.push(data.slice(2 + i * cols, 2 + (i + 1) * cols));
const [row, col, colour] = data.slice(2 + rows * cols);
console.log(repaint(grid, row, col, colour).map((line) => line.join(" ")).join("\n"));
