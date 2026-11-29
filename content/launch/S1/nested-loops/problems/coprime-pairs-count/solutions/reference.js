const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let count = 0;
for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
        let a = i, b = j;
        while (b !== 0) {
            const r = a % b;
            a = b;
            b = r;
        }
        if (a === 1) {
            count++;
        }
    }
}
console.log(String(count));
