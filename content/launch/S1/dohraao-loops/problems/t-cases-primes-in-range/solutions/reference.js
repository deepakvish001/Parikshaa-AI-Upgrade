const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let pos = 1;
const out = [];
for (let tc = 1; tc <= t; tc++) {
    const a = Number(data[pos]);
    const b = Number(data[pos + 1]);
    pos += 2;
    let count = 0;
    for (let x = a; x <= b; x++) {
        if (x < 2) continue;
        let isPrime = true;
        for (let d = 2; d * d <= x; d++) {
            if (x % d === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) count++;
    }
    out.push(String(count));
}
console.log(out.join("\n"));
