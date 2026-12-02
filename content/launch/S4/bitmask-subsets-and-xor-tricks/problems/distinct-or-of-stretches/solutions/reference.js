const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// Every value is below 2^30, so | on plain numbers is exact (it works on 32-bit integers).
const seen = new Set();
let cur = [];   // the different ORs of the stretches that end at day r, smallest first
for (let r = 0; r < n; r++) {
  const v = data[1 + r];
  const nxt = [v];
  for (const x of cur) {
    const y = x | v;
    if (y !== nxt[nxt.length - 1]) nxt.push(y);
  }
  cur = nxt;
  for (const y of cur) seen.add(y);
}
process.stdout.write(seen.size + "\n");
