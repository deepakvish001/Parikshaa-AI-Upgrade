// balance <= 9 * 10^6 and total < 10^9 + 7: every value stays far below 2^53, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const digits = data[1];
const MOD = 1000000007;
let balance = 0;
let total = 0;
for (let i = 0; i < n; i++) {
  balance += digits.charCodeAt(i) - 48;
  total = (total + balance) % MOD;
}
process.stdout.write(balance + "\n" + total + "\n");
