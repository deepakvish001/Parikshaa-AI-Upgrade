const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// Number is fine here: every value stays below 3 * 10^9, far under 2^53
const a = Number(data[0]), b = Number(data[1]), k = Number(data[2]);
let count = 0;
let last = 0;
for (let i = a; i < b; i += k) {
    count = count + 1;
    last = i;
}
if (count === 0) {
    console.log("0 NONE");
} else {
    console.log(count + " " + last);
}
