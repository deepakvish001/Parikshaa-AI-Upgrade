const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let best = Number(data[1]);
let where = 1;
let i = 2;
while (i <= n) {
    const x = Number(data[i]);
    if (x > best) {
        best = x;
        where = i;
    }
    i++;
}
console.log(best + " " + where);
