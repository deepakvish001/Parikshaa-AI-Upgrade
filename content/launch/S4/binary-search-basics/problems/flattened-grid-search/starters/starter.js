const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], q = data[pos++];
const g = [];   // g[shelf][slot]
for (let r = 0; r < n; r++) {
  g.push(data.slice(pos, pos + m));
  pos += m;
}
const out = [];
for (let t = 0; t < q; t++) {
  const x = data[pos++];
  out.push("0");   // TODO: "shelf slot" (1-based) of x, or -1
}
process.stdout.write(out.join("\n") + "\n");
