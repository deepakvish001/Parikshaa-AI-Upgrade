const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let m = n;
let found = false;
while (!found) {
    const left = Math.floor(m / 1000);
    const right = m % 1000;
    let sl = 0;
    let t = left;
    while (t > 0) {
        sl = sl + (t % 10);
        t = Math.floor(t / 10);
    }
    let sr = 0;
    t = right;
    while (t > 0) {
        sr = sr + (t % 10);
        t = Math.floor(t / 10);
    }
    if (sl === sr) {
        found = true;
    } else {
        m = m + 1;
    }
}
console.log(String(m).padStart(6, "0"));
