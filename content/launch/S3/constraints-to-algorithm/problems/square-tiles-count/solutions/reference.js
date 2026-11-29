// n reaches 10^18, far above 2^53, so the exact checks use BigInt.
// Math.sqrt on the rounded Number only gives a guess, which the loops fix.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const n = BigInt(data[1 + i]);
  let r = BigInt(Math.floor(Math.sqrt(Number(n))));
  while (r * r > n) r -= 1n;
  while ((r + 1n) * (r + 1n) <= n) r += 1n;
  out.push(r.toString());
}
process.stdout.write(out.join("\n") + "\n");
