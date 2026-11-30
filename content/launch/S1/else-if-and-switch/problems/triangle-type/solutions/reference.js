const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);
const valid = a + b > c && a + c > b && b + c > a;
let ans;
if (!valid) {
    ans = "INVALID";
} else if (a === b && b === c) {
    ans = "EQUILATERAL";
} else if (a === b || b === c || a === c) {
    ans = "ISOSCELES";
} else {
    ans = "SCALENE";
}
console.log(ans);
