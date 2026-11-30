const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = data[0];
let ans;
switch (c) {
    case "I": ans = "1"; break;
    case "V": ans = "5"; break;
    case "X": ans = "10"; break;
    case "L": ans = "50"; break;
    case "C": ans = "100"; break;
    case "D": ans = "500"; break;
    case "M": ans = "1000"; break;
    default: ans = "INVALID";
}
console.log(ans);
