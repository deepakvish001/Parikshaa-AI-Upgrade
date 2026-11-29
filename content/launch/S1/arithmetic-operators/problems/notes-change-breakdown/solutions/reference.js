const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const n500 = Math.floor(a / 500);        // JS "/" keeps the fraction, so cut it
const r1 = a % 500;
const n200 = Math.floor(r1 / 200);
const r2 = r1 % 200;
const n100 = Math.floor(r2 / 100);
const left = r2 % 100;
console.log(n500 + " " + n200 + " " + n100 + " " + left);
