const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007n;
const a = BigInt(data[0]);
const b = Number(data[1]);
let result = 1n;
for (let i = 1; i <= b; i++) {
    result = result * a % MOD;
}
console.log(result.toString());
