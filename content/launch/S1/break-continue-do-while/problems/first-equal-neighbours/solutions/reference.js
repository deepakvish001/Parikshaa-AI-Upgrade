const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let prev = Number(data[1]);
let ans = -1;
for (let i = 2; i <= n; i++) {
    const x = Number(data[i]);
    if (x === prev) {
        ans = i;
        break;
    }
    prev = x;
}
console.log(ans === -1 ? "NONE" : String(ans));
