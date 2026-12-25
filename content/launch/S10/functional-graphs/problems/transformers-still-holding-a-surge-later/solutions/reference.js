const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] for i = 1..n. Return the answer for every k in ks.
// Note: a very large k loses its last digits as a number, but it stays far above n.
function liveTransformers(n, to, ks) {
  const waiting = new Int32Array(n + 1);
  const height = new Int32Array(n + 1);
  const atLeast = new Int32Array(n + 2);
  const order = [];
  for (let i = 1; i <= n; i++) waiting[to[i]]++;
  for (let i = 1; i <= n; i++) if (waiting[i] === 0) order.push(i);
  for (let head = 0; head < order.length; head++) {
    const v = order[head];
    const w = to[v];
    height[w] = Math.max(height[w], height[v] + 1);
    if (--waiting[w] === 0) order.push(w);
  }
  for (const v of order) atLeast[height[v]]++;
  for (let h = n; h >= 0; h--) atLeast[h] += atLeast[h + 1];
  return ks.map((k) => n - order.length + (k <= n ? atLeast[k] : 0));
}

const n = data[0];
const to = [0, ...data.slice(2, n + 2)];
console.log(liveTransformers(n, to, data.slice(n + 2)).join("\n"));
