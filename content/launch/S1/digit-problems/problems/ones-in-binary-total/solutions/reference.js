const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let ones = 0;
for (let i = 1; i <= n; i++) {
    let t = i;
    while (t > 0) {
        ones = ones + (t % 2);
        t = Math.floor(t / 2);
    }
}
console.log(ones);
