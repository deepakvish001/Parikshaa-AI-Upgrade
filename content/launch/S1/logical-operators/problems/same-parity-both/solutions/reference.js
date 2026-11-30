const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
// In JavaScript, -7 % 2 is -1, so test odd with !== 0
if ((a % 2 === 0 && b % 2 === 0) || (a % 2 !== 0 && b % 2 !== 0)) {
    console.log("SAME");
} else {
    console.log("DIFFERENT");
}
