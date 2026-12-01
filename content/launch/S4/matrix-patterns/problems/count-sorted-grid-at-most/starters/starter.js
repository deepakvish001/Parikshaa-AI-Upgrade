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
  out.push(0);   // TODO: count the cells of g that are <= x
}
process.stdout.write(out.join("\n") + "\n");
