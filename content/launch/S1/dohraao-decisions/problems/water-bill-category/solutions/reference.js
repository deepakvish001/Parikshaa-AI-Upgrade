const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const u = Number(data[0]);
let ans;
if (u > 50) {
    ans = "VERY HIGH";
} else if (u > 25) {
    ans = "HIGH";
} else if (u > 10) {
    ans = "MEDIUM";
} else {
    ans = "LOW";
}
console.log(ans);
