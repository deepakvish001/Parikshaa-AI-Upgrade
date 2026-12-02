const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let k = 1; k <= q; k++) {
  // x can be up to 2^63 - 1, past the exact range of a Number (2^53), so use BigInt.
  // BigInt behaves like an endless two's complement, so x & -x keeps only the lowest 1.
  const x = BigInt(data[k]);
  const low = x & -x;
  // low is 2^i, so its binary text is a 1 followed by i zeros.
  const i = low.toString(2).length - 1;
  out.push(low.toString() + " " + i);
}
process.stdout.write(out.join("\n") + "\n");
