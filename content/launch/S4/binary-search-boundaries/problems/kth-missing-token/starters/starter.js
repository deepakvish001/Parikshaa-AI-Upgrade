const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);
pos += n;
const out = [];
for (let j = 0; j < q; j++) {
  const k = data[pos++];
  out.push(0);   // TODO: the k-th positive number that is not in a
}
process.stdout.write(out.join("\n") + "\n");
