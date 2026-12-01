const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;   // stays below 2 * 10^6, so a Number is exact
for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
        let a = i;
        let b = j;
        while (b !== 0) {
            const r = a % b;
            a = b;
            b = r;
        }
        total += a;
    }
}
console.log(String(total));
