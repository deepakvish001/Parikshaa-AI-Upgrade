const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// h can be 10^18, more than 2^53, so BigInt keeps every digit exact
const h = BigInt(data[0]);
const u = BigInt(data[1]);
const d = BigInt(data[2]);
let days;
if (u >= h) {
    days = 1n;                                  // out on day 1, before any night
} else {
    const rest = h - u;
    const step = u - d;
    const more = (rest + step - 1n) / step;     // BigInt division drops the fraction: this is ceil
    days = 1n + more;
}
console.log(days.toString());
