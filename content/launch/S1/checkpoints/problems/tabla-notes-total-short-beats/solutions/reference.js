const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const beats = { L: 8, H: 4, Q: 2, T: 1 };
let total = 0;
for (let i = 1; i <= n; i++) total += beats[data[i]];
console.log(total);
