const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const c = Number(data[2]);
// Sums reach 4 * 10^9, far below 2^53 - 1, so Number is exact here.
if (a + b > c && a + c > b && b + c > a) {
    console.log("YES");
} else {
    console.log("NO");
}
