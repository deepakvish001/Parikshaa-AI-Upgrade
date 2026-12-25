const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}
function evenCut(xs, ys) {
  const n = xs.length;
  const area = new Array(n).fill(0);
  const edge = new Array(n).fill(0);
  for (let k = 1; k < n; k++) {
    area[k] = area[k - 1] + xs[k - 1] * ys[k] - ys[k - 1] * xs[k];
    edge[k] = edge[k - 1] + common(xs[k] - xs[k - 1], ys[k] - ys[k - 1]);
  }
  const whole = area[n - 1] + xs[n - 1] * ys[0] - ys[n - 1] * xs[0];
  const around = edge[n - 1] + common(xs[0] - xs[n - 1], ys[0] - ys[n - 1]);
  const inside = (whole - around) / 2 + 1;
  let best = Infinity;
  let j = 2;
  for (let i = 0; i < n - 2; i++) {
    const last = i === 0 ? n - 2 : n - 1;
    if (j < i + 2) j = i + 2;
    const base = -area[i] + edge[i] + 1;
    while (j < last && base + area[j] + xs[j] * ys[i] - ys[j] * xs[i] - edge[j] < inside) j++;
    for (let c = j - 1; c <= j; c++) {
      if (c >= i + 2) {
        best = Math.min(best, Math.abs(base + area[c] + xs[c] * ys[i] - ys[c] * xs[i] - edge[c] - inside));
      }
    }
  }
  return best;
}

const xs = [];
const ys = [];
for (let i = 0; i < data[0]; i++) {
  xs.push(data[1 + 2 * i]);
  ys.push(data[2 + 2 * i]);
}
console.log(String(evenCut(xs, ys)));
