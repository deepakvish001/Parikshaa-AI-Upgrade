const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], k = data[pos++];
for (let t = 0; t < k; t++) {
  const r1 = data[pos++], c1 = data[pos++], r2 = data[pos++], c2 = data[pos++], v = data[pos++];
  // TODO: record this carpet
}
// TODO: build the thickness of every tile and print n lines of m numbers
const out = [];
process.stdout.write(out.join("\n"));
