const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const di = [-1, -1, -1, 0, 0, 1, 1, 1];
const dj = [-1, 0, 1, -1, 1, -1, 0, 1];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const m = Number(data[pos++]);
  const g = data.slice(pos, pos + n);
  pos += n;
  let count = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      let ok = true;
      for (let d = 0; d < 8; d++) {
        const r = i + di[d], c = j + dj[d];
        // g[-1] is undefined in JavaScript: check first.
        if (r < 0 || r >= n || c < 0 || c >= m) continue;
        if (g[r][c] >= g[i][j]) ok = false;
      }
      if (ok) count++;
    }
  }
  out.push(String(count));
}
process.stdout.write(out.join("\n") + "\n");
