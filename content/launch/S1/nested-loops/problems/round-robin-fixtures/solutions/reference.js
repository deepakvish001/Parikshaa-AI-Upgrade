const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
const out = [];
let total = 0;
for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
        out.push(i + " vs " + j);
        total++;
    }
}
out.push(String(total));
let left = 0;
for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
        if (i === k || j === k) {
            continue;
        }
        out.push(i + " vs " + j);
        left++;
    }
}
out.push(String(left));
console.log(out.join("\n"));
