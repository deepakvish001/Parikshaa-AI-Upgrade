// c reaches 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const c = BigInt(data[1 + 2 * i]);
  const s = BigInt(data[2 + 2 * i]);
  let full = c / s;
  if (c % s > 0n) full += 1n;
  out.push(full.toString());
}
process.stdout.write(out.join("\n") + "\n");
