// n is up to 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so every value is a BigInt.
// BigInt division rounds toward zero, which is floor division for positive numbers.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = BigInt(data[1 + q]);
  out.push((n / 3n + n / 5n - n / 15n).toString());
}
process.stdout.write(out.join("\n") + "\n");
