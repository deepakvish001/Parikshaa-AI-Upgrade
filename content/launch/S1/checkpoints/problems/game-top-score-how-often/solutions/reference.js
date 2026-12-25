const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let best = Number(data[1]), times = 1;
for (let i = 2; i <= n; i++) {
  const s = Number(data[i]);
  if (s > best) {
    best = s;
    times = 1;
  } else if (s === best) times++;
}
console.log(best + " " + times);
