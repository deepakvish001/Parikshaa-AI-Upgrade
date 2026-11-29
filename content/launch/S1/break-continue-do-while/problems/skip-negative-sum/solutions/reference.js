const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;
let count = 0;
for (let i = 0; i < n; i++) {
    const x = Number(data[1 + i]);
    if (x < 0) {
        continue;
    }
    total += x;
    count++;
}
console.log(total + " " + count);
