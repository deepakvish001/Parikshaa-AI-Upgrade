const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
const h = Math.floor((m + 30) / 60);     // JS "/" keeps the fraction, so cut it
console.log(h);
