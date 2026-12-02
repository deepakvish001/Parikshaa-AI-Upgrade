const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// x goes up to 10^18, past the exact range of a JavaScript number (2^53), so use BigInt.
const q = Number(data[0]);
const out = [];
for (let t = 1; t <= q; t++) {
  const x = BigInt(data[t]);
  if ((x & (x - 1n)) === 0n) {
    out.push("YES");
  } else {
    // The binary string of x has bit_length digits; the next power is 1 followed by that many 0s.
    const len = BigInt(x.toString(2).length);
    out.push((1n << len).toString());
  }
}
process.stdout.write(out.join("\n") + "\n");
