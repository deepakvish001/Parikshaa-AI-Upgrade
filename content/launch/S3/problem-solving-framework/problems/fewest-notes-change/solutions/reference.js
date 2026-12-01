// Amounts reach 10^18, far past 2^53: BigInt for the amount and every count.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const NOTES = [2000n, 500n, 200n, 100n, 50n, 20n, 10n, 5n, 2n, 1n];
const q = Number(data[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  let rest = BigInt(data[i]);
  const counts = [];
  let total = 0n;
  for (const d of NOTES) {
    const take = rest / d;
    rest -= take * d;
    counts.push(take);
    total += take;
  }
  out.push([total, ...counts].join(" "));
}
process.stdout.write(out.join("\n") + "\n");
