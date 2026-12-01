const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = [0];   // a[1..n]
for (let i = 1; i <= n; i++) a.push(data[pos++]);
// TODO: prepare what you need from a here
// Careful: a product of 2 numbers below MOD can pass 2^53, where a Number stops being exact.
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  out.push(0);   // TODO: the product of a[l..r] modulo MOD
}
process.stdout.write(out.join("\n") + "\n");
