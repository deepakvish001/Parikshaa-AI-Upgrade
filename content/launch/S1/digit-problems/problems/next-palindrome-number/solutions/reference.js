const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let m = n + 1;
let found = false;
while (!found) {
    let t = m;
    let rev = 0;
    while (t > 0) {
        rev = rev * 10 + (t % 10);
        t = Math.floor(t / 10);
    }
    if (rev === m) {
        found = true;
    } else {
        m = m + 1;
    }
}
console.log(m);
