const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
// -12 % 4 is -0 in JavaScript, and -0 === 0 is true, so this works for negative numbers too
if (b !== 0 && a % b === 0) {
    console.log("YES");
} else {
    console.log("NO");
}
