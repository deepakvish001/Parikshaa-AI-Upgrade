const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const s = Number(data[0]);
const k = Number(data[1]);
const share = Math.trunc(s / k);   // JavaScript / gives a decimal, so cut it
const left = s % k;
console.log(share + " " + left);
