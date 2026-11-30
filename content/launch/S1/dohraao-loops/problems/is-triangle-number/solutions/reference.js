const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is at most 10^12, far below 2^53, so a Number is exact
let k = 0;
let total = 0;
while (total < n) {
    k += 1;
    total += k;
}
if (total === n) {
    console.log("YES " + k);
} else {
    console.log("NO");
}
