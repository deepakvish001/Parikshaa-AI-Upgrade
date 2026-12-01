const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);
const w = Math.floor(d / 7);       // JS "/" keeps the fraction, so cut it
const left = d % 7;
console.log(w + " " + left);
