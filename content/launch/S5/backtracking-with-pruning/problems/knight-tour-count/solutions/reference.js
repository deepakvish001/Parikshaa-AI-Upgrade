const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const DR = [-2, -2, -1, -1, 1, 1, 2, 2];
const DC = [-1, 1, -2, 2, -2, 2, -1, 1];

let visited, deg, jumps; // visited squares (blocked count as visited), free-neighbour counts, neighbour lists
let dead = 0; // unvisited free squares with deg 0

function visit(r, c) {
  visited[r][c] = true;
  if (deg[r][c] === 0) dead--;
  for (const [nr, nc] of jumps[r][c]) {
    deg[nr][nc]--;
    if (deg[nr][nc] === 0 && !visited[nr][nc]) dead++;
  }
}

function unvisit(r, c) {
  for (const [nr, nc] of jumps[r][c]) {
    if (deg[nr][nc] === 0 && !visited[nr][nc]) dead--;
    deg[nr][nc]++;
  }
  if (deg[r][c] === 0) dead++;
  visited[r][c] = false;
}

// The knight stands on (r, c); left free squares are still unvisited.
// Return how many ways it can visit all of them, each exactly once.
function countTours(r, c, left) {
  if (left === 0) return 1;
  // Dead-square check: such a square could only be the last one.
  if (left > 1 && dead > 0) return 0;
  let total = 0;
  for (const [nr, nc] of jumps[r][c]) {
    if (!visited[nr][nc]) {
      visit(nr, nc);
      total += countTours(nr, nc, left - 1);
      unvisit(nr, nc);
    }
  }
  return total;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const rows = Number(data[pos++]), cols = Number(data[pos++]);
  const sr = Number(data[pos++]), sc = Number(data[pos++]);
  const grid = data.slice(pos, pos + rows);
  pos += rows;
  visited = [];
  jumps = [];
  let freeCount = 0;
  for (let r = 0; r < rows; r++) {
    visited.push([]);
    jumps.push([]);
    for (let c = 0; c < cols; c++) {
      visited[r].push(grid[r][c] === "#");
      const list = [];
      if (grid[r][c] === ".") {
        freeCount++;
        for (let k = 0; k < 8; k++) {
          const nr = r + DR[k], nc = c + DC[k];
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === ".") list.push([nr, nc]);
        }
      }
      jumps[r].push(list);
    }
  }
  deg = jumps.map((row) => row.map((l) => l.length));
  dead = 0;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) if (grid[r][c] === "." && deg[r][c] === 0) dead++;
  visit(sr, sc);
  out.push(String(countTours(sr, sc, freeCount - 1)));
}
process.stdout.write(out.join("\n") + "\n");
