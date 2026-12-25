const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const k = Number(data[0]);
let a = 0, b = 0;
for (const ch of data[1]) {
  if (ch === "A") a++;
  else b++;
  if (Math.max(a, b) >= k && Math.abs(a - b) >= 2) break;
}
console.log(a + " " + b);
