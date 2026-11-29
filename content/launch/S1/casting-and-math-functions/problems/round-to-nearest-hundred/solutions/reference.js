const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const rounded = Math.floor((n + 50) / 100) * 100;     // JS "/" keeps the fraction, so cut it
console.log(rounded);
