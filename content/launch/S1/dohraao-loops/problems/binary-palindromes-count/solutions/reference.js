const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let count = 0;
for (let x = 1; x <= n; x++) {
    let m = x;
    let rev = 0;
    while (m > 0) {
        rev = rev * 2 + (m % 2);
        m = Math.floor(m / 2);
    }
    if (rev === x) count++;
}
console.log(count);
