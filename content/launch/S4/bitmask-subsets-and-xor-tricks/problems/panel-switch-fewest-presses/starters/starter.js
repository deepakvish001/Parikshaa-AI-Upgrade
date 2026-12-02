const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const n = data[p++], m = data[p++], q = data[p++];
const s = data.slice(p, p + n);
p += n;
// TODO: prepare what you need from the switches here
const out = [];
for (let k = 0; k < q; k++) {
  const t = data[p++];
  out.push(0); // TODO: the fewest switches that give pattern t, or -1
}
process.stdout.write(out.join("\n") + "\n");
