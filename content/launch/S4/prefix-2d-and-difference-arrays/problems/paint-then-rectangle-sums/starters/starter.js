const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], k = data[pos++], q = data[pos++];
// TODO: prepare what you need for the throws here
for (let t = 0; t < k; t++) {
  const r1 = data[pos++], c1 = data[pos++], r2 = data[pos++], c2 = data[pos++], v = data[pos++];
  // TODO: record the throw
}
// TODO: build what the questions need
const out = [];
for (let t = 0; t < q; t++) {
  const r1 = data[pos++], c1 = data[pos++], r2 = data[pos++], c2 = data[pos++];
  out.push(0);   // TODO: the paint on rows r1..r2, columns c1..c2
}
process.stdout.write(out.join("\n") + "\n");
