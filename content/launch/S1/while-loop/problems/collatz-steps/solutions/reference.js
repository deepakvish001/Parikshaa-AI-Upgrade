const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = Number(data[0]);   // the values stay below 2^53, so Number is exact here
let steps = 0;
while (n !== 1) {
    if (n % 2 === 0) {
        n = n / 2;
    } else {
        n = 3 * n + 1;
    }
    steps++;
}
console.log(steps);
