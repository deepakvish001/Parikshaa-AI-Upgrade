const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
let bestX = a;
let bestS = -1;
for (let x = a; x <= b; x++) {
    let v = x;   // climbs to at most 1570824736, far below 2^53, so a Number is exact
    let s = 0;
    while (v !== 1) {
        if (v % 2 === 0) v = v / 2;
        else v = 3 * v + 1;
        s++;
    }
    if (s > bestS) {
        bestX = x;
        bestS = s;
    }
}
console.log(bestX + " " + bestS);
