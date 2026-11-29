const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let count = 0;
for (let a = 1; a <= n; a++) {
    for (let b = a + 1; b <= n; b++) {
        const s = a * a + b * b;
        if (s > n * n) {
            break;
        }
        let c = Math.floor(Math.sqrt(s));
        while (c * c > s) {
            c--;
        }
        while ((c + 1) * (c + 1) <= s) {
            c++;
        }
        if (c * c === s) {
            count++;
        }
    }
}
console.log(count);
