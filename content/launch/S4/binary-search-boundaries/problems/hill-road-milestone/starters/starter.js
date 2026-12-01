const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const h = data.slice(pos, pos + n);
pos += n;
// TODO: prepare what you need from h here
const out = [];
for (let k = 0; k < q; k++) {
  const x = data[pos++];
  const res = [];   // TODO: the board numbers (1-based) that show x, in increasing order
  out.push(res.length ? res.join(" ") : "-1");
}
process.stdout.write(out.join("\n") + "\n");
