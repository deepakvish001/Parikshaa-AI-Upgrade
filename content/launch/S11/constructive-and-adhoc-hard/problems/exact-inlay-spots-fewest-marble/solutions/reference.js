const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestBlock(rows, cols, a, b, k) {
  let best = [Infinity, 0, 0, 0];
  for (let height = a; height <= rows; height++) {
    const q = Math.floor(k / (height - a + 1));
    const r = k % (height - a + 1);
    const width = q + b - 1;
    const cost = height * width + (r ? r + a - 1 : 0);
    if (width + (r > 0 ? 1 : 0) <= cols && cost < best[0]) best = [cost, height, width, r ? r + a - 1 : 0];
  }
  return best;
}

// Return n strings of length m ('#' marble, '.' plain), or null if k places are impossible.
function layMarble(n, m, a, b, k) {
  if (k > Math.max(0, n - a + 1) * Math.max(0, m - b + 1)) return null;
  const grid = Array.from({ length: n }, () => new Array(m).fill("."));
  if (k > 0) {
    const [, height, width, extra] = bestBlock(n, m, a, b, k);
    for (let i = 0; i < height; i++) for (let j = 0; j < width; j++) grid[i][j] = "#";
    for (let i = 0; i < extra; i++) grid[i][width] = "#";
  }
  return grid.map((row) => row.join(""));
}

const out = [];
for (let q = 0; q < data[0]; q++) {
  const rows = layMarble(data[1 + 5 * q], data[2 + 5 * q], data[3 + 5 * q], data[4 + 5 * q], data[5 + 5 * q]);
  if (rows === null) out.push("-1");
  else for (const row of rows) out.push(row);
}
console.log(out.join("\n"));
