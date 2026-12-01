const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], q = data[pos++];
const g = [];
for (let r = 0; r < n; r++) {
  g.push(data.slice(pos, pos + m));
  pos += m;
}
const total = n * m;
const out = [];
for (let t = 0; t < q; t++) {
  const x = data[pos++];
  // reading place i is shelf floor(i / m), slot i % m; first place with code >= x
  let lo = 0, hi = total;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (g[Math.floor(mid / m)][mid % m] >= x) hi = mid;
    else lo = mid + 1;
  }
  if (lo < total && g[Math.floor(lo / m)][lo % m] === x) out.push(`${Math.floor(lo / m) + 1} ${(lo % m) + 1}`);
  else out.push("-1");
}
process.stdout.write(out.join("\n") + "\n");
