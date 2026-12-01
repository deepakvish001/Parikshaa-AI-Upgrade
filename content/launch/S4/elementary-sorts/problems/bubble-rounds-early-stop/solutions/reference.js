const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const h = [];
for (let i = 0; i < n; i++) h.push(Number(data[1 + i]));
// passes = 1 + max over i of (children before i who are strictly taller), or 0 when n = 1
let best = 0;
for (let i = 0; i < n; i++) {
  let t = 0;
  for (let j = 0; j < i; j++) if (h[j] > h[i]) t++;
  if (t > best) best = t;
}
process.stdout.write((n > 1 ? best + 1 : 0) + "\n");
