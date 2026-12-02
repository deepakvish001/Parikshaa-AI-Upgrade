const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
// The answer can reach about 9 * 10^18, far above 2^53, so it is kept as a BigInt.
// The stretch counts stay below 2^53 and are exact as Numbers.
const total = n * (n + 1) / 2;
let ans = 0n;
for (let b = 0; b < 30; b++) {
  let zero = 0, run = 0;
  for (let i = 0; i < n; i++) {
    if ((a[i] >>> b) & 1) {
      zero += run * (run + 1) / 2;
      run = 0;
    } else {
      run++;
    }
  }
  zero += run * (run + 1) / 2;
  ans += BigInt(total - zero) << BigInt(b);
}
process.stdout.write(ans.toString() + "\n");
