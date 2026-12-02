const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const q = data[pos++];
const out = [];
for (let k = 0; k < q; k++) {
  const d1 = data[pos++], m1 = data[pos++], y1 = data[pos++];
  const d2 = data[pos++], m2 = data[pos++], y2 = data[pos++];
  out.push(0);   // TODO: the number of days between the 2 dates
}
process.stdout.write(out.join("\n") + "\n");
