const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const recs = [];
  for (let i = 0; i < n; i++) {
    const r = Number(data[pos++]), x = Number(data[pos++]), y = Number(data[pos++]);
    recs.push([x + y, Math.min(x, y), r]);
  }
  // All 3 rules, in order. The default sort compares strings, so a comparator is a must.
  recs.sort((p, q) => (q[0] - p[0]) || (q[1] - p[1]) || (p[2] - q[2]));
  out.push(recs.map((rec) => rec[2]).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
