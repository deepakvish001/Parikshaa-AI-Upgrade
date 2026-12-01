const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
// g[i * m + j] is the book in row i, column j (0-based)
const g = data.slice(2, 2 + n * m);
// slants start at (n - 1, 0), ..., (0, 0), then (0, 1), ..., (0, m - 1)
for (let s = 0; s < n + m - 1; s++) {
  const si = s < n ? n - 1 - s : 0;
  const sj = s < n ? 0 : s - n + 1;
  const k = Math.min(n - si, m - sj);
  const vals = new Int32Array(k);
  for (let t = 0; t < k; t++) vals[t] = g[(si + t) * m + sj + t];
  vals.sort();
  for (let t = 0; t < k; t++) g[(si + t) * m + sj + t] = vals[t];
}
const out = [];
for (let i = 0; i < n; i++) out.push(g.slice(i * m, (i + 1) * m).join(" "));
process.stdout.write(out.join("\n") + "\n");
