const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;
let t = n;
while (t > 0) {
    const d = t % 10;
    let fact = 1;
    for (let i = 1; i <= d; i++) {
        fact = fact * i;
    }
    total = total + fact;
    t = Math.floor(t / 10);
}
console.log(total === n ? "YES" : "NO");
