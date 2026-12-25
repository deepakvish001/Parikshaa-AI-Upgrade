const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest sideways distance, or -1.
function farthest(h, v, T) {
  const n = h.length;
  let top = 0, straight = 0;
  for (let i = 0; i < n; i++) {
    top = Math.max(top, v[i]);
    straight += h[i] / v[i];
  }
  if (straight > T) return -1;
  let low = 0, high = 2e10;
  for (let it = 0; it < 100; it++) {
    const u = (low + high) / 2;
    let spent = 0;
    for (let i = 0; i < n; i++) {
      const r = v[i] / top;
      spent += (h[i] / v[i]) * Math.sqrt((1 + u * u) / (1 + (1 - r * r) * u * u));
    }
    if (spent <= T) low = u;
    else high = u;
  }
  let side = 0;
  for (let i = 0; i < n; i++) {
    const r = v[i] / top;
    side += (h[i] * r * low) / Math.sqrt(1 + (1 - r * r) * low * low);
  }
  return side;
}

const [n, T] = data;
const h = [], v = [];
for (let i = 0; i < n; i++) {
  h.push(data[2 + 2 * i]);
  v.push(data[3 + 2 * i]);
}
const answer = farthest(h, v, T);
console.log(answer === -1 ? "-1" : answer.toFixed(9));
