const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = Math.floor(n / 10000), b = Math.floor(n / 1000) % 10, c = Math.floor(n / 100) % 10;
const d = Math.floor(n / 10) % 10, e = n % 10;
const rev = e * 10000 + d * 1000 + c * 100 + b * 10 + a;
console.log(String(a + b + c + d + e));
console.log(String(rev).padStart(5, "0"));
