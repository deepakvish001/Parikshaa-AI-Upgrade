const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const halls = [];
for (let i = 0; i < n; i++) {
  halls.push([data[pos], data[pos + 1]]);   // [capacity, rent]
  pos += 2;
}
// TODO: prepare what you need from the halls here
const out = [];
for (let j = 0; j < q; j++) {
  const g = data[pos++];
  out.push(0);   // TODO: the smallest rent among the halls with capacity >= g, or -1
}
process.stdout.write(out.join("\n") + "\n");
