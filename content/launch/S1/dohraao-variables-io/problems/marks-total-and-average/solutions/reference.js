const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = data.slice(0, 5).map(Number);
const total = m[0] + m[1] + m[2] + m[3] + m[4];
const avg = total / 5;     // JS numbers are already decimals
console.log(String(total));
console.log(avg.toFixed(2));
