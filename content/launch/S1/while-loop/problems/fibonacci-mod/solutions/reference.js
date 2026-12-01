const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
const n = Number(data[0]);
let a = 0;   // F(i)
let b = 1;   // F(i + 1); a + b stays below 2^53, so Number is exact
let i = 0;
while (i < n) {
    const c = (a + b) % MOD;
    a = b;
    b = c;
    i++;
}
console.log(a);
