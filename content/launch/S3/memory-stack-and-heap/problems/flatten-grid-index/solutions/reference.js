// One flat typed array, row after row. Cell (i, j) is at (i - 1) * c + (j - 1).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);
const c = Number(data[1]);
const flat = new Int8Array(r * c);
for (let k = 0; k < r * c; k++) flat[k] = Number(data[2 + k]);
let pos = 2 + r * c;
const q = Number(data[pos]);
const out = [];
for (let k = 0; k < q; k++) {
  const i = Number(data[pos + 1 + 2 * k]);
  const j = Number(data[pos + 2 + 2 * k]);
  out.push(flat[(i - 1) * c + (j - 1)]);
}
process.stdout.write(out.join("\n") + "\n");
