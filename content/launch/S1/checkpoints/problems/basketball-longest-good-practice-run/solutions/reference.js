const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
let run = 0, best = 0;
for (let i = 0; i < n; i++) {
  run = Number(data[i + 2]) >= k ? run + 1 : 0;
  if (run > best) best = run;
}
console.log(best);
