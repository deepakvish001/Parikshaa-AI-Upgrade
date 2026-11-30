const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0n;                          // BigInt: the answer can pass 2^53
for (let i = 1n; i <= BigInt(n); i++) {
    total += i * i;
}
console.log(total.toString());
