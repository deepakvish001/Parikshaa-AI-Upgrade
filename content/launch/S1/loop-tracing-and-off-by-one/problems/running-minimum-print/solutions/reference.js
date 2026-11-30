const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let low = 0;
let out = "";
for (let i = 1; i <= n; i++) {
    const x = Number(data[i]);
    if (i === 1 || x < low) {            // invariant: low is the smallest of the first i values
        low = x;
    }
    out += low + "\n";
}
process.stdout.write(out);
