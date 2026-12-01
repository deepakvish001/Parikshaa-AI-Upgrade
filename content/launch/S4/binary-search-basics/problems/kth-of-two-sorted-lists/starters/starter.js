const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], q = data[pos++];
const A = data.slice(pos, pos + n);   // gate A's serials, sorted
pos += n;
const B = data.slice(pos, pos + m);   // gate B's serials, sorted
pos += m;
const out = [];
for (let t = 0; t < q; t++) {
  const a = data[pos++], b = data[pos++], k = data[pos++];
  out.push(0);   // TODO: the k-th smallest of A[0..a-1] and B[0..b-1]
}
process.stdout.write(out.join("\n") + "\n");
