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
  // reading place i is shelf floor(i / m), slot i % m; the plain search template over the places
  let lo = 0, hi = total - 1, found = "-1";
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const r = Math.floor(mid / m), c = mid % m;
    if (g[r][c] === x) { found = `${r + 1} ${c + 1}`; break; }
    if (g[r][c] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  out.push(found);
}
process.stdout.write(out.join("\n") + "\n");
