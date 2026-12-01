const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// x and k go up to 10^18: read them as BigInt, a Number is exact only up to 2^53.
const MOD = 1000000007n;
const q = Number(tokens[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const x = BigInt(tokens[1 + 2 * i]), k = BigInt(tokens[2 + 2 * i]);
  out.push(0n);   // TODO: the side after k rounds, starting from side x
}
process.stdout.write(out.join("\n") + "\n");
