const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// h[c]: free cells going up from row r in column c. ends[c]: free rectangles whose bottom-right cell is (r, c).
// With p = the nearest column left of c with h[p] < h[c] (or -1): ends[c] = h[c] * (c - p) + ends[p].
// The total stays below 10^11 < 2^53, so plain numbers are exact.
function countSites(grid, n, m) {
  const h = new Int32Array(m), st = new Int32Array(m);
  const ends = new Float64Array(m);
  let total = 0;
  for (let r = 0; r < n; r++) {
    const row = grid[r];
    for (let c = 0; c < m; c++) h[c] = row.charCodeAt(c) === 46 ? h[c] + 1 : 0;
    let top = 0;
    for (let c = 0; c < m; c++) {
      while (top > 0 && h[st[top - 1]] >= h[c]) top--;
      const p = top === 0 ? -1 : st[top - 1];
      ends[c] = h[c] * (c - p) + (p >= 0 ? ends[p] : 0);
      total += ends[c];
      st[top++] = c;
    }
  }
  return total;
}

const n = Number(data[0]), m = Number(data[1]);
console.log(String(countSites(data.slice(2, 2 + n), n, m)));
