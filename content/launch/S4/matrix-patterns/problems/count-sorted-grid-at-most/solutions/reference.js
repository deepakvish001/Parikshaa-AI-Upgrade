const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], q = data[pos++];
const g = [];
for (let i = 0; i < n; i++) {
  g.push(data.slice(pos, pos + m));
  pos += m;
}
const out = [];
for (let k = 0; k < q; k++) {
  const x = data[pos++];
  // staircase from the bottom-left: j only moves right while we go up
  let j = 0, c = 0;
  for (let i = n - 1; i >= 0; i--) {
    const row = g[i];
    while (j < m && row[j] <= x) j++;
    c += j;
  }
  out.push(c);
}
process.stdout.write(out.join("\n") + "\n");
