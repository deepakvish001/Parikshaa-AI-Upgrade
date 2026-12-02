const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
// The total can reach about 6 * 10^18, far above 2^53, so it is kept as a BigInt.
// Each part ones * zeros * 2^b is built from exact numbers and added as a BigInt.
let total = 0n;
for (let b = 0; b < 30; b++) {
  let ones = 0;
  for (let i = 0; i < n; i++) ones += (a[i] >>> b) & 1;
  const zeros = n - ones;
  total += BigInt(ones) * BigInt(zeros) * (1n << BigInt(b));
}
process.stdout.write(total.toString() + "\n");
