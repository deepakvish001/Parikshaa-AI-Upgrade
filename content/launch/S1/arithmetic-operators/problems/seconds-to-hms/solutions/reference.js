const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const s = Number(data[0]);
const h = Math.floor(s / 3600);          // JS "/" keeps the fraction, so cut it
const m = Math.floor((s % 3600) / 60);
const sec = s % 60;
console.log(h + " " + m + " " + sec);
