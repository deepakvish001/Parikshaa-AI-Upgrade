const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let answer = n;
for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) {
        answer = d;
        break;
    }
}
console.log(answer);
