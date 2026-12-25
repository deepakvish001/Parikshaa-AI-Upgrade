const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of plots in one walk.
function longestClimb(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const memo = new Int32Array(rows * cols);
  const walk = (x, y) => {
    const at = x * cols + y;
    if (memo[at]) return memo[at];
    let best = 1;
    const here = grid[x][y];
    if (x > 0 && grid[x - 1][y] > here) best = Math.max(best, 1 + walk(x - 1, y));
    if (x + 1 < rows && grid[x + 1][y] > here) best = Math.max(best, 1 + walk(x + 1, y));
    if (y > 0 && grid[x][y - 1] > here) best = Math.max(best, 1 + walk(x, y - 1));
    if (y + 1 < cols && grid[x][y + 1] > here) best = Math.max(best, 1 + walk(x, y + 1));
    memo[at] = best;
    return best;
  };
  let answer = 0;
  for (let x = 0; x < rows; x++) for (let y = 0; y < cols; y++) answer = Math.max(answer, walk(x, y));
  return answer;
}

const r = data[0];
const c = data[1];
const grid = [];
for (let i = 0; i < r; i++) grid.push(data.slice(2 + i * c, 2 + (i + 1) * c));
console.log(longestClimb(grid));
