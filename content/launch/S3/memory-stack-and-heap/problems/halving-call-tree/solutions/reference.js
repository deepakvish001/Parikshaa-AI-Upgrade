// n reaches 10^18 and the call count 2^61 - 1, both above 2^53: use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  let m = BigInt(data[1 + i]);
  let bits = 0n;
  while (m > 0n) {
    m /= 2n;
    bits += 1n;
  }
  out.push(((1n << (bits + 1n)) - 1n).toString() + " " + (bits + 1n).toString());
}
process.stdout.write(out.join("\n") + "\n");
