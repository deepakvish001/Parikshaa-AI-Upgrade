// n is up to 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const n = BigInt(data[1 + i]);
  const pos = n % 2n === 0n ? -(n / 2n) : (n + 1n) / 2n;
  out.push(pos.toString());
}
process.stdout.write(out.join("\n") + "\n");
