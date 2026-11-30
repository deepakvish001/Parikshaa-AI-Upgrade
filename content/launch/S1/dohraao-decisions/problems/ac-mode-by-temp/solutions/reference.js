const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let ans;
if (t < 18) {
    ans = "COLD";
} else if (t <= 26) {
    ans = "PLEASANT";
} else {
    ans = "HOT";
}
console.log(ans);
