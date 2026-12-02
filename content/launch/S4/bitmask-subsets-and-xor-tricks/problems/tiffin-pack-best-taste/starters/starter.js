const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const w = [], t = [];   // dish i is bit i of a mask
for (let i = 0; i < n; i++) {
  w.push(data[pos++]);
  t.push(data[pos++]);
}
// TODO: prepare what you need from all 2^n packs here
const out = [];
for (let qi = 0; qi < q; qi++) {
  const cap = data[pos++];
  out.push(0);   // TODO: the best taste of a pack with weight <= cap
}
process.stdout.write(out.join("\n") + "\n");
