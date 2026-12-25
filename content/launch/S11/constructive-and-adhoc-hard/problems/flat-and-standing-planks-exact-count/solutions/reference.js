const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return n strings of length m ('-', '|', pillar '#') with exactly h flat planks, or null if none.
function layPlanks(n, m, h, r, c) {
  if (n % 2 === 0 || m % 2 === 0 || (r + c) % 2 !== 0) return null;
  const most = (n * m - 1) / 2 - (r % 2 ? (n - 1) / 2 : (n + 1) / 2);
  const least = c % 2 ? (m - 1) / 2 : (m + 1) / 2;
  if (h < least || h > most || (most - h) % 2 !== 0) return null;
  const grid = Array.from({ length: n }, () => new Array(m).fill("-"));
  const R = r - 1;
  const C = c - 1;
  const squares = [];
  const pairs = [];
  grid[R][C] = "#";
  if (r % 2) {
    for (let i = 0; i < R; i += 2) pairs.push(i);
    for (let i = R + 1; i < n; i += 2) pairs.push(i);
  } else {
    grid[R - 1][C + 1] = grid[R][C + 1] = "|";
    grid[R][C - 1] = grid[R + 1][C - 1] = "|";
    for (let j = 0; j < C - 1; j += 2) squares.push([R - 1, j]);
    for (let j = C + 2; j < m; j += 2) squares.push([R - 1, j]);
    for (let i = 0; i < R - 1; i += 2) pairs.push(i);
    for (let i = R + 2; i < n; i += 2) pairs.push(i);
  }
  for (const i of pairs) {
    grid[i][0] = grid[i + 1][0] = "|";
    for (let j = 1; j < m; j += 2) squares.push([i, j]);
  }
  for (const [i, j] of squares.slice(0, (most - h) / 2)) grid[i][j] = grid[i][j + 1] = grid[i + 1][j] = grid[i + 1][j + 1] = "|";
  return grid.map((row) => row.join(""));
}

const out = [];
for (let q = 0; q < data[0]; q++) {
  const rows = layPlanks(data[1 + 5 * q], data[2 + 5 * q], data[3 + 5 * q], data[4 + 5 * q], data[5 + 5 * q]);
  if (rows === null) out.push("-1");
  else for (const row of rows) out.push(row);
}
console.log(out.join("\n"));
