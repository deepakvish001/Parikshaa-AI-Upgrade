const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);   // the weights in the order of the stand: a sorted list, turned at 1 point
pos += n;
// TODO: prepare what you need from a here
const out = [];
for (let t = 0; t < q; t++) {
  const x = data[pos++];
  out.push("0 0");   // TODO: the heaviest weight <= x and the lightest weight >= x, or -1 for a missing side
}
process.stdout.write(out.join("\n") + "\n");
