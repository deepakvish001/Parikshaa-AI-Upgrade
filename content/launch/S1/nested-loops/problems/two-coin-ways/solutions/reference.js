const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const x = Number(data[1]);
const y = Number(data[2]);
let count = 0;
for (let p = 0; p * x <= a; p++) {
    const rest = a - p * x;
    if (rest % y === 0) {
        count++;
    }
}
console.log(count);
