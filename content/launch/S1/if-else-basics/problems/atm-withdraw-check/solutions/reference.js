const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const b = Number(data[0]);   // at most 10^12, far below 2^53 - 1, so Number is exact
const w = Number(data[1]);
if (w <= b) {
    console.log(b - w);
} else {
    console.log("INSUFFICIENT");
}
