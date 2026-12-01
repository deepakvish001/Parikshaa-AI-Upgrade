const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let cur = 0;
let best = -1000000001;
for (let i = 1; i <= n; i++) {
    const x = Number(data[i]);
    if (cur > 0) {
        cur = cur + x;
    } else {
        cur = x;
    }
    if (cur > best) {
        best = cur;
    }
}
console.log(String(best));
