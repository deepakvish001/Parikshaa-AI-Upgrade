const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let k = 0; k < q; k++) {
  // x can be up to 2^63 - 1, past the exact range of a Number (2^53), so use BigInt.
  const x = BigInt(data[1 + 3 * k]);
  const l = BigInt(data[2 + 3 * k]), r = BigInt(data[3 + 3 * k]);
  const mask = ((1n << (r - l + 1n)) - 1n) << l; // ones on bits l .. r
  out.push((x ^ mask).toString()); // XOR with 1 flips a bit
}
process.stdout.write(out.join("\n") + "\n");
