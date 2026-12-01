const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let ways = 0;
for (let a = 0; a * a <= n; a++) {
    for (let b = a; a * a + b * b <= n; b++) {
        const rest = n - a * a - b * b;
        let c = Math.floor(Math.sqrt(rest));
        while (c * c > rest) c--;
        while ((c + 1) * (c + 1) <= rest) c++;
        if (c * c === rest && c >= b) {
            ways++;
        }
    }
}
console.log(String(ways));
