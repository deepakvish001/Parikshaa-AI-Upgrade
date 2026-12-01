const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const s = Number(data[2]);
let count = 0;
for (let x = 1; x <= a; x++) {
    for (let y = 1; y <= b; y++) {
        if (x + y === s) {
            count++;
        }
    }
}
console.log(count);
