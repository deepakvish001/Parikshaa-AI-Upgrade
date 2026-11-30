const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);
let line = String(n % 10n);
n = n / 10n;
while (n > 0n) {
    line += " " + String(n % 10n);
    n = n / 10n;
}
console.log(line);
