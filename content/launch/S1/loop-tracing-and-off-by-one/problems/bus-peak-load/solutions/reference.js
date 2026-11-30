const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// the load stays below 10^14, far under 2^53, so a normal Number is exact
let onBoard = 0;
let best = 0;                                   // the bus starts empty
for (let i = 1; i <= n; i++) {
    const a = Number(data[2 * i - 1]);
    const b = Number(data[2 * i]);
    onBoard = onBoard - a;                      // people get off first
    onBoard = onBoard + b;                      // then people get on
    if (onBoard > best) {                       // check only after the boarding
        best = onBoard;
    }
}
console.log(String(best));
