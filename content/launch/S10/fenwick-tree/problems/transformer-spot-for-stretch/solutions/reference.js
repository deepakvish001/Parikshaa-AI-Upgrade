const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// place[i], load[i] belong to house i+1. Return [house, loss] for every message of type 2.
function transformerSpots(n, place, load, ops) {
  const value = new Array(n + 1).fill(0);
  const tw = new Array(n + 1).fill(0);
  const tp = new Array(n + 1).fill(0);
  const put = (i, x) => {
    const dw = x - value[i], dp = dw * place[i - 1];
    value[i] = x;
    for (; i <= n; i += i & -i) {
      tw[i] += dw;
      tp[i] += dp;
    }
  };
  const prefix = (tree, i) => {
    let total = 0;
    for (; i; i &= i - 1) total += tree[i];
    return total;
  };
  for (let i = 1; i <= n; i++) put(i, load[i - 1]);
  let top = 1;
  while (top * 2 <= n) top *= 2;
  const out = [];
  for (const [t, l, r] of ops) {
    if (t === 1) {
      put(l, r);
      continue;
    }
    const w0 = prefix(tw, l - 1), p0 = prefix(tp, l - 1);
    const w1 = prefix(tw, r), p1 = prefix(tp, r);
    const total = w1 - w0;
    if (total === 0) {
      out.push([l, 0]);
      continue;
    }
    let need = w0 + Math.floor((total + 1) / 2);
    let at = 0;
    for (let step = top; step; step >>= 1) {
      if (at + step <= n && tw[at + step] < need) {
        at += step;
        need -= tw[at];
      }
    }
    const s = at + 1;
    const wm = prefix(tw, s), pm = prefix(tp, s), x = place[s - 1];
    out.push([s, x * (wm - w0) - (pm - p0) + (p1 - pm) - x * (w1 - wm)]);
  }
  return out;
}

const n = data[0], q = data[1];
const ops = [];
for (let k = 0; k < q; k++) ops.push(data.slice(2 + 2 * n + 3 * k, 5 + 2 * n + 3 * k));
const found = transformerSpots(n, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), ops);
console.log(found.map((a) => a.join(" ")).join("\n"));
