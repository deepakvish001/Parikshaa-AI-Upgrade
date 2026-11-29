const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let out = "";
let i = n;
while (i >= 1) {
    out += i + "\n";
    i--;
}
out += "LIFTOFF\n";
process.stdout.write(out);
