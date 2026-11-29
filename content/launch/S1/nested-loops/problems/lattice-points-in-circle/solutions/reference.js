const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);
let count = 0;
for (let x = -r; x <= r; x++) {
    for (let y = -r; y <= r; y++) {
        if (x * x + y * y <= r * r) {
            count++;
        }
    }
}
console.log(String(count));
