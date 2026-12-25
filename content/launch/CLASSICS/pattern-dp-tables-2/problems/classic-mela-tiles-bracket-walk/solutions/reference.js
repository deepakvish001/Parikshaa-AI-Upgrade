const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return true if some right/down path is balanced.
function balancedPath(grid) {
  const m = grid.length, n = grid[0].length;
  const top = m + n;
  const reach = Array.from({ length: n }, () => new Uint8Array(top + 1));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const now = new Uint8Array(top + 1);
      const step = grid[i][j] === "(" ? 1 : -1;
      for (let c = 0; c <= top; c++) {
        const before = reach[j][c] || (j > 0 && reach[j - 1][c]) || (i === 0 && j === 0 && c === 0);
        if (before && c + step >= 0 && c + step <= top) now[c + step] = 1;
      }
      reach[j] = now;
    }
  }
  return reach[n - 1][0] === 1;
}

let at = 1;
const out = [];
for (let k = 0; k < Number(data[0]); k++) {
  const m = Number(data[at]);
  out.push(balancedPath(data.slice(at + 2, at + 2 + m)) ? "YES" : "NO");
  at += 2 + m;
}
console.log(out.join("\n"));
