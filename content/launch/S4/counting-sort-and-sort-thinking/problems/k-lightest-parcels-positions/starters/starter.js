const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const w = [0];   // w[1..n]: the weight of the parcel at each position
for (let i = 1; i <= n; i++) w.push(data[1 + i]);
const out = [];
// TODO: the positions of the k lightest parcels, in increasing order
process.stdout.write(out.join(" ") + "\n");
