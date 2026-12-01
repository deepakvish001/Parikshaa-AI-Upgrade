// n is at most 10^12, below Number.MAX_SAFE_INTEGER (2^53 - 1), so plain numbers are exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let count = 0;
for (let i = 1; i * i <= n; i++) {
  if (n % i === 0) count += i * i === n ? 1 : 2;
}
process.stdout.write(count + "\n");
