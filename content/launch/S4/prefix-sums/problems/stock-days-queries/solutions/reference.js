const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
// Every stock-days total is below 2^53 in size, so a plain Number holds it exactly.
// p2[i] = stock[1] + ... + stock[i], where stock[i] = c[1] + ... + c[i]
const p2 = new Float64Array(n + 1);
let stock = 0;
for (let i = 1; i <= n; i++) {
  stock += data[pos++];
  p2[i] = p2[i - 1] + stock;
}
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  out.push(p2[r] - p2[l - 1]);
}
process.stdout.write(out.join("\n") + "\n");
