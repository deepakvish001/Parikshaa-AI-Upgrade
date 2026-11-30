const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = Number(data[0]);
let steps = 0;
while (n !== 1 && n !== 4) {
    let s = 0;
    let m = n;
    while (m > 0) {
        const d = m % 10;
        s += d * d;
        m = Math.floor(m / 10);
    }
    n = s;
    steps++;
}
const word = n === 1 ? "HAPPY" : "SAD";
console.log(word + " " + steps);
