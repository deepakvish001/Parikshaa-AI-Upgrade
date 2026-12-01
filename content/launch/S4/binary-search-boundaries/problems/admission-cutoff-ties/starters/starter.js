const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);   // a[0..n-1], non-increasing
pos += n;
const out = [];
for (let j = 0; j < q; j++) {
  const k = data[pos++];
  // TODO: the cutoff for k seats and how many students have exactly that score
  out.push("0 0");
}
process.stdout.write(out.join("\n") + "\n");
