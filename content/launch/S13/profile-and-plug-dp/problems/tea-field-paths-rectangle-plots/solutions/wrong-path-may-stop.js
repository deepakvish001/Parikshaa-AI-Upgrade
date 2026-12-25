const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total value of the built pieces.
function bestPaths(n, m, side, below) {
  const size = 1 << (m - 1);
  const noLeft = new Float64Array(size);
  const left = new Float64Array(size);
  for (let mask = 0; mask < size; mask++) {
    for (let j = 0; j < m - 1; j++) if ((mask >> j) & 1) noLeft[mask] += side[0][j];
  }
  for (let i = 1; i < n; i++) {
    for (let mask = 0; mask < size; mask++) left[mask] = noLeft[mask] + below[i - 1][0];
    for (let j = 0; j < m - 1; j++) {
      const down = side[i][j];
      const right = below[i - 1][j + 1];
      const bit = 1 << j;
      for (let a = 0; a < size; a++) {
        if (a & bit) continue;
        const b = a | bit;
        const y = noLeft[b];
        const p = left[a];
        const q = left[b];
        noLeft[a] = Math.max(noLeft[a], p);
        noLeft[b] = Math.max(y, q) + down;
        left[b] = Math.max(y, q, p) + down + right;
        left[a] = Math.max(p, q) + right;
      }
    }
    for (let mask = 0; mask < size; mask++) noLeft[mask] = Math.max(noLeft[mask], left[mask]);
  }
  return noLeft.reduce((x, y) => Math.max(x, y));
}

const [n, m] = data;
let at = 2;
const side = [];
for (let i = 0; i < n; i++, at += m - 1) side.push(data.slice(at, at + m - 1));
const below = [];
for (let i = 0; i + 1 < n; i++, at += m) below.push(data.slice(at, at + m));
console.log(String(bestPaths(n, m, side, below)));
