const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const c = [0];   // c[1..n]
for (let i = 1; i <= n; i++) c.push(data[pos++]);
// TODO: prepare what you need from c here
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  out.push(0);   // TODO: the stock-days of the days l..r
}
process.stdout.write(out.join("\n") + "\n");
