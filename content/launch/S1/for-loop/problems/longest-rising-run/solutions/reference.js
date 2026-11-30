const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let prev = -1;
let run = 0;
let best = 0;
for (let i = 1; i <= n; i++) {
    const x = Number(data[i]);
    if (x > prev) {
        run += 1;
    } else {
        run = 1;
    }
    if (run > best) {
        best = run;
    }
    prev = x;
}
console.log(best);
