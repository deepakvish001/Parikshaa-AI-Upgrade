const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const m = data[pos++], q = data[pos++];
const d = [];   // the day each mistake was logged
for (let i = 0; i < m; i++) d.push(data[pos++]);
// TODO: prepare what you need from d here
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  out.push(0);   // TODO: how many reviews fall on days l..r
}
process.stdout.write(out.join("\n") + "\n");
