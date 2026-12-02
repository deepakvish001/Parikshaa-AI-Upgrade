const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let k = 1; k <= q; k++) {
  // x can be up to 2^63 - 1, past the exact range of a Number (2^53), so use BigInt.
  const x = BigInt(data[k]);
  // The binary text of x has exactly w digits, except that 0 is written "0" but needs 0 bits.
  const w = x === 0n ? 0 : x.toString(2).length;
  out.push((w - 1) + " " + w);
}
process.stdout.write(out.join("\n") + "\n");
