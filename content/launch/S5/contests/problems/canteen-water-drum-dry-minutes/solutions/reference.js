const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[i] and v[i] describe visit i. Return [dry minutes, spilled litres].
function drumDay(C, T, n, t, v) {
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => t[a] - t[b]);
  let water = C;
  let now = 0;
  let dry = 0;
  let spilled = 0;
  for (const i of order) {
    const gap = t[i] - now;
    dry += Math.max(0, gap - water);
    water = Math.max(0, water - gap);
    water += v[i];
    spilled += Math.max(0, water - C);
    water = Math.min(water, C);
    now = t[i];
  }
  dry += Math.max(0, T - now - water);
  return [dry, spilled];
}

const n = data[2];
const t = [];
const v = [];
for (let i = 0; i < n; i++) {
  t.push(data[3 + 2 * i]);
  v.push(data[4 + 2 * i]);
}
console.log(drumDay(data[0], data[1], n, t, v).join(" "));
