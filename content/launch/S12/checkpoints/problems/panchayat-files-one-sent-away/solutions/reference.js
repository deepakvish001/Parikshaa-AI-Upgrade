const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastLoss(n, t, c, h) {
  const order = Array.from({ length: n }, (_, i) => i);
  order.sort((a, b) => t[a] * c[b] - t[b] * c[a]);
  let later = c.reduce((s, x) => s + x, 0);
  let clock = 0;
  let total = 0;
  let gain = 0;
  for (const i of order) {
    clock += t[i];
    later -= c[i];
    total += c[i] * clock;
    gain = Math.max(gain, c[i] * clock + t[i] * later - h[i]);
  }
  return total - gain;
}

const n = data[0];
const t = [];
const c = [];
const h = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 3 * i]);
  c.push(data[2 + 3 * i]);
  h.push(data[3 + 3 * i]);
}
console.log(String(leastLoss(n, t, c, h)));
