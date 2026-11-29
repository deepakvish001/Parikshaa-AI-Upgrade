const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]), m = Number(data[1]), y = Number(data[2]);
const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const long31 = m === 1 || m === 3 || m === 5 || m === 7 || m === 8 || m === 10 || m === 12;
const short30 = m === 4 || m === 6 || m === 9 || m === 11;
let ans;
if (m < 1 || m > 12) {
    ans = "INVALID";
} else {
    let maxDay = 28;
    if (long31) maxDay = 31;
    if (short30) maxDay = 30;
    if (m === 2 && leap) maxDay = 29;
    if (d <= maxDay) {
        ans = "VALID";
    } else {
        ans = "INVALID";
    }
}
console.log(ans);
