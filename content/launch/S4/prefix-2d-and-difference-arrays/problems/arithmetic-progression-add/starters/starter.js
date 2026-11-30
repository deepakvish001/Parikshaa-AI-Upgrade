const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++];
// TODO: prepare what you need for the rounds here
for (let k = 0; k < m; k++) {
  const l = data[pos++], r = data[pos++];
  // TODO: record the round l..r
}
const a = new Array(n).fill(0);   // TODO: the laddoos of seats 1..n
process.stdout.write(a.join(" ") + "\n");
