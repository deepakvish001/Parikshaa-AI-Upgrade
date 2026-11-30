const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let a = 2; a <= n; a++) {
    let sa = 1;
    for (let d = 2; d * d <= a; d++) {
        if (a % d === 0) {
            sa += d;
            if (d !== a / d) sa += a / d;
        }
    }
    const b = sa;
    if (a < b && b <= n) {
        let sb = 1;
        for (let d = 2; d * d <= b; d++) {
            if (b % d === 0) {
                sb += d;
                if (d !== b / d) sb += b / d;
            }
        }
        if (sb === a) {
            lines.push(a + " " + b);
        }
    }
}
if (lines.length === 0) lines.push("NONE");
console.log(lines.join("\n"));
