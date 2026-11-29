const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = Number(data[1]);
let count = 0;
for (let a = 1; a <= n; a++) {
    for (let b = a + 1; b <= n; b++) {
        const c = s - a - b;
        if (c > b && c <= n) {
            count++;
        }
    }
}
console.log(count);
