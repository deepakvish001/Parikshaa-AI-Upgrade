const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let out = "";
for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
        out += String(j);
        if (j < n) out += " ";
    }
    out += "\n";
}
out += "\n";
for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
        out += String(i);
        if (j < n) out += " ";
    }
    out += "\n";
}
process.stdout.write(out);
