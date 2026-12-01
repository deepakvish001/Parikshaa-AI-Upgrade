const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], k = data[2];
const g = data.slice(3, 3 + n * m);   // g[i * m + j]
const rings = Math.floor((Math.min(n, m) + 1) / 2);
for (let t = 0; t < rings; t++) {
  const top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
  const pos = [];   // flat index of each place of ring t, clockwise from its top-left tile
  for (let j = left; j <= right; j++) pos.push(top * m + j);
  for (let i = top + 1; i <= bottom; i++) pos.push(i * m + right);
  if (top < bottom) for (let j = right - 1; j >= left; j--) pos.push(bottom * m + j);
  if (left < right) for (let i = bottom - 1; i > top; i--) pos.push(i * m + left);
  const L = pos.length;
  const ring = pos.map((x) => g[x]);
  const s = k % L;
  for (let p = 0; p < L; p++) g[pos[p]] = ring[(p - s + L) % L];
}
const out = [];
for (let i = 0; i < n; i++) out.push(g.slice(i * m, i * m + m).join(" "));
process.stdout.write(out.join("\n") + "\n");
