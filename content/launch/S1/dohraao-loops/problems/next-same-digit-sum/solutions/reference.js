const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let target = 0;
let x = n;
while (x > 0) {
    target += x % 10;
    x = Math.floor(x / 10);
}
let m = n + 1;
while (true) {
    let s = 0;
    x = m;
    while (x > 0) {
        s += x % 10;
        x = Math.floor(x / 10);
    }
    if (s === target) break;
    m++;
}
console.log(m);
