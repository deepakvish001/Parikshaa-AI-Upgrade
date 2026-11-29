// The total reaches 2^63 - 1, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const k = BigInt(data[1 + i]);
  const top = 1n << k;
  out.push((top - 1n + top).toString());
}
process.stdout.write(out.join("\n") + "\n");
