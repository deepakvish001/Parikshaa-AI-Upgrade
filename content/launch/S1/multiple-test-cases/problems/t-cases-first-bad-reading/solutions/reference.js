const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let ptr = 1;
const out = [];
for (let tc = 1; tc <= t; tc++) {
    const n = Number(data[ptr]);
    ptr += 1;
    let pos = 0;
    for (let i = 1; i <= n; i++) {
        const x = Number(data[ptr]);
        ptr += 1;                  // always move on, even after the answer is known
        if (pos === 0 && x > 1000) {
            pos = i;
        }
    }
    out.push(String(pos));
}
console.log(out.join("\n"));
