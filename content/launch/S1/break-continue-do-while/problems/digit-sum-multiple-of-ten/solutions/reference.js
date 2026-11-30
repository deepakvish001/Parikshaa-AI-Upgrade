const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let m = n;
while (true) {
    let t = m;
    let s = 0;
    while (t > 0) {
        s += t % 10;
        t = Math.floor(t / 10);
    }
    if (s % 10 === 0) {
        break;
    }
    m++;
}
console.log(m);
