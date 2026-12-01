const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);   // stall positions, sorted
pos += n;
const out = [];
for (let t = 0; t < q; t++) {
  const x = data[pos++], k = data[pos++];
  out.push("0");   // TODO: the k stalls closest to x, in increasing position
}
process.stdout.write(out.join("\n") + "\n");
