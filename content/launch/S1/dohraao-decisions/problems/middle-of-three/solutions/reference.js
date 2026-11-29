const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);
let ans;
if ((b < a && a < c) || (c < a && a < b)) {
    ans = a;
} else if ((a < b && b < c) || (c < b && b < a)) {
    ans = b;
} else {
    ans = c;
}
console.log(ans);
