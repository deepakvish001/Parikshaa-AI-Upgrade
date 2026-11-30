const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = data[0];
const b = data[1];
let ans;
if (a === b) {
    ans = "DRAW";
} else if ((a === "R" && b === "S") || (a === "P" && b === "R") || (a === "S" && b === "P")) {
    ans = "FIRST";
} else {
    ans = "SECOND";
}
console.log(ans);
