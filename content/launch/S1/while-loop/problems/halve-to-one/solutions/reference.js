const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);
let steps = 0;
while (n > 1n) {
    n = n / 2n;
    steps++;
}
console.log(steps);
