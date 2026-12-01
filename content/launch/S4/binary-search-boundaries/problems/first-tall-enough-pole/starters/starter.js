const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);   // pole heights in road order
pos += n;
// TODO: prepare what you need from a here
const out = [];
for (let k = 0; k < q; k++) {
  const h = data[pos++];
  out.push(0);   // TODO: the number of the first pole with height >= h, or -1
}
process.stdout.write(out.join("\n") + "\n");
