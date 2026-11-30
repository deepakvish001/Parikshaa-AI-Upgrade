const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const LOW = -1000000001;
let first = LOW;
let second = LOW;
for (let i = 1; i <= n; i++) {
    const x = Number(data[i]);
    if (x > first) {
        second = first;
        first = x;
    } else if (x < first && x > second) {
        second = x;
    }
}
console.log(second === LOW ? "NONE" : String(second));
