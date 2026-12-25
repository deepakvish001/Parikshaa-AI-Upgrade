const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [m, p, e] = data.map(Number);
let ways = 0;
for (let pens = 0; pens * p <= m; pens++) {
  if ((m - pens * p) % e === 0) ways++;
}
console.log(ways);
