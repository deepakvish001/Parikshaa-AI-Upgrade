const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);
// b * b and 4 * a * c are at most 4000000000000, far below 2^53, so Number is exact here
const disc = b * b - 4 * a * c;
let ans;
if (disc > 0) {
    ans = "TWO";
} else if (disc === 0) {
    ans = "ONE";
} else {
    ans = "NONE";
}
console.log(ans);
