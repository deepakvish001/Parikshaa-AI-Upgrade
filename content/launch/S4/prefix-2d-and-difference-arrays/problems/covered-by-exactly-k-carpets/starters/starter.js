const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], k = data[pos++], t = data[pos++];
for (let s = 0; s < k; s++) {
  const r1 = data[pos++], c1 = data[pos++], r2 = data[pos++], c2 = data[pos++];
  // TODO: record this sheet
}
const exact = 0;     // TODO: cells under exactly t sheets
const covered = 0;   // TODO: cells under at least 1 sheet
process.stdout.write(exact + " " + covered + "\n");
