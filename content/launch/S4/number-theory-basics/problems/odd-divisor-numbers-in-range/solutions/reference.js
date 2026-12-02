const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
// l and r go up to 10^18, past 2^53, so they are BigInts. A Number square root gives a guess,
// and exact BigInt squares correct it.
function isqrtExact(x) {
  let s = BigInt(Math.floor(Math.sqrt(Number(x))));
  while (s > 0n && s * s > x) s--;
  while ((s + 1n) * (s + 1n) <= x) s++;
  return s;
}
const out = [];
for (let i = 0; i < q; i++) {
  const l = BigInt(data[1 + 2 * i]), r = BigInt(data[2 + 2 * i]);
  // Only perfect squares have an odd number of divisors.
  out.push((isqrtExact(r) - isqrtExact(l - 1n)).toString());
}
process.stdout.write(out.join("\n") + "\n");
