const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const k = Number(data[2]);
let count = 0;
for (let i = a; i <= b; i++) {
    if (i % k === 0) {
        count++;
    }
}
console.log(count);
