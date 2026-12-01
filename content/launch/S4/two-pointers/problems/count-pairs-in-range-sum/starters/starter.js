const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let k = 0; k < t; k++) {
  const n = data[pos++], L = data[pos++], R = data[pos++];
  const a = data.slice(pos, pos + n);
  pos += n;
  out.push(0);   // TODO: count the pairs i < j with L <= a[i] + a[j] <= R
}
process.stdout.write(out.join("\n") + "\n");
