const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let small = Number(data[1]);
let big = small;
for (let i = 2; i <= n; i++) {
    const x = Number(data[i]);
    if (x < small) small = x;
    if (x > big) big = x;
}
console.log(small + " " + big);
