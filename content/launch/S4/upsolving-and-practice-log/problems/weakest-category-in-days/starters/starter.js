const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const names = ["misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"];
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = [0];   // a[1..n], each 1..6
for (let i = 1; i <= n; i++) a.push(data[pos++]);
// TODO: prepare what you need from a here
const out = [];
for (let t = 0; t < q; t++) {
  const l = data[pos++], r = data[pos++];
  out.push(names[0] + " 0");   // TODO: the most frequent category among the entries l..r
}
process.stdout.write(out.join("\n") + "\n");
