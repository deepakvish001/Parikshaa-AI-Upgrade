// The answer reaches 5 * 10^17, above Number.MAX_SAFE_INTEGER (2^53 - 1), so use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = new Array(t);
for (let i = 0; i < t; i++) {
  const n = BigInt(data[1 + i]);
  out[i] = ((n * (n + 1n)) / 2n).toString();
}
process.stdout.write(out.join("\n") + "\n");
