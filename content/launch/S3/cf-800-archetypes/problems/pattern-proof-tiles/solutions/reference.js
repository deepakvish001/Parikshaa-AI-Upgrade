// ways(k) = ways(k - 1) + 2 * ways(k - 2). ways(60) is about 7.7 * 10^17, above 2^53,
// so a Number would lose the last digits: BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const n = Number(data[i]);
  let prev2 = 1n;
  let prev1 = 1n;
  for (let k = 2; k <= n; k++) {
    const cur = prev1 + 2n * prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  out.push(prev1.toString());
}
process.stdout.write(out.join("\n") + "\n");
