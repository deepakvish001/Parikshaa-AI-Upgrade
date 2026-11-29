const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const MOD = 1000000007;
let ans = 1;
let i = 1;
// ans < MOD and i <= 10^6, so ans * i < 2^53: a plain Number is exact here
while (i <= n) {
    ans = ans * i % MOD;
    i++;
}
console.log(ans);
