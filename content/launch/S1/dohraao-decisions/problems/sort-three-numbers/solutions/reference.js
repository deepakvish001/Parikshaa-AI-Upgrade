const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);
if (a > b) { const t = a; a = b; b = t; }
if (b > c) { const t = b; b = c; c = t; }
if (a > b) { const t = a; a = b; b = t; }
console.log(a + " " + b + " " + c);
