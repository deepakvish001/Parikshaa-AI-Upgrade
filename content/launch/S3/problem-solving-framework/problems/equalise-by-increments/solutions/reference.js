// The total reaches 8 * 10^13 and the answers stay below 2^53, but BigInt keeps
// every step exact without having to argue about it.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0n;
let low = BigInt(data[1]);
for (let i = 1; i <= n; i++) {
  const x = BigInt(data[i]);
  total += x;
  if (x < low) low = x;
}
const days = total - BigInt(n) * low;
process.stdout.write(`${days} ${low + days}\n`);
