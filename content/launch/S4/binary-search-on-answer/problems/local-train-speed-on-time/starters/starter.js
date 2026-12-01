const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]);
const [whole, frac] = tok[1].split(".");
const h = Number(whole) * 100 + Number(frac);   // H in hundredths of an hour
const d = [];
for (let i = 0; i < n; i++) d.push(Number(tok[2 + i]));
let ans = -1;
// TODO: the smallest speed whose run ends within h hundredths, or -1
console.log(String(ans));
