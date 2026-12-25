const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the ranks around the circle, starting with 1, or [] if impossible.
function arrangeStand(n, s) {
  if (s % 2 || s < 2 * n - 2 || s > 2 * Math.floor(n / 2) * Math.floor((n + 1) / 2)) return [];
  const half = s / 2;
  let t = 1;
  while (t + 1 <= Math.floor(n / 2) && n - 1 + t * t <= half) t++;
  let extra = half + (t * (t + 1)) / 2 - n;
  const peaks = [];
  for (let v = t + 1; v < 2 * t; v++) {
    peaks.push(v);
    extra -= v;
  }
  const room = n - 2 * t;
  for (let i = peaks.length - 1; i >= 0; i--) {
    const step = Math.min(room, extra);
    peaks[i] += step;
    extra -= step;
  }
  const chosen = new Uint8Array(n + 1);
  for (const p of peaks) chosen[p] = 1;
  const order = [1];
  for (let v = t + 1; v < n; v++) if (!chosen[v]) order.push(v);
  order.push(n);
  for (let i = 0; i < peaks.length; i++) order.push(i + 2, peaks[i]);
  return order;
}

const n = data[0];
const s = data[1];
const order = arrangeStand(n, s);
console.log(order.length ? order.join(" ") : "-1");
