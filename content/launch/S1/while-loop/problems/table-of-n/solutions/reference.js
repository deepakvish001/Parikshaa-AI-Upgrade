const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let out = "";
let i = 1;
while (i <= 10) {
    out += n + " x " + i + " = " + (n * i) + "\n";
    i++;
}
process.stdout.write(out);
