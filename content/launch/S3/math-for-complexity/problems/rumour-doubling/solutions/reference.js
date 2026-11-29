// 2^62 is far above Number.MAX_SAFE_INTEGER (2^53 - 1), so use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const k = Number(data[1 + i]);
  let count = 1n;
  for (let day = 0; day < k; day++) count *= 2n;
  out.push(count.toString());
}
process.stdout.write(out.join("\n") + "\n");
