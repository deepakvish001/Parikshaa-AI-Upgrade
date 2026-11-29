const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
    const n = Number(data[i]);
    let prime = n >= 2;
    for (let d = 2; d * d <= n; d++) {
        if (n % d === 0) {
            prime = false;
            break;
        }
    }
    out.push(prime ? "YES" : "NO");
}
console.log(out.join("\n"));
