const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// The total can pass 2^53: keep it in a BigInt.
const q = Number(data[0]);
const out = [];
for (let k = 0; k < q; k++) {
  const n = Number(data[1 + k]);
  let total = 0n;   // TODO: the total number of 1 bits in the page numbers 1..n
  out.push(total.toString());
}
process.stdout.write(out.join("\n") + "\n");
