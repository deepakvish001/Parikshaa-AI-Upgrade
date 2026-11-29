const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);   // at most 10^12, and (x - start) * rate stays below 2^53, so Number is exact
let tax;
if (x > 1000000) {
    tax = 50000 + Math.floor((x - 1000000) * 20 / 100);
} else if (x > 700000) {
    tax = 20000 + Math.floor((x - 700000) * 10 / 100);
} else if (x > 300000) {
    tax = Math.floor((x - 300000) * 5 / 100);
} else {
    tax = 0;
}
console.log(String(tax));
