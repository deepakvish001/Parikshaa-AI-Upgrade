const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
let count = 0;
for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
        if ((i + j) % k === 0) {
            count++;
        }
    }
}
console.log(count);
