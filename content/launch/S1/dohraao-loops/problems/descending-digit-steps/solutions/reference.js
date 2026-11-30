const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let out = "";
for (let i = 1; i <= n; i++) {
    for (let s = 1; s <= n - i; s++) {
        out += " ";
    }
    for (let d = i; d >= 1; d--) {
        out += String(d);
    }
    out += "\n";
}
process.stdout.write(out);
