const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] is the chart time of stand i+1; line i joins u[i] and v[i]. Return n minutes.
function spreadTimes(d, u, v) {
  const n = d.length;
  const near = Array.from({ length: n }, () => []);
  for (let i = 0; i < u.length; i++) {
    near[u[i] - 1].push(v[i] - 1);
    near[v[i] - 1].push(u[i] - 1);
  }
  const order = [0];
  const up = new Array(n).fill(-1);
  for (let at = 0; at < order.length; at++) {
    const x = order[at];
    for (const y of near[x])
      if (y !== up[x]) {
        up[y] = x;
        order.push(y);
      }
  }
  const down = new Array(n).fill(0);
  for (let at = n - 1; at >= 0; at--) {
    const x = order[at];
    const sides = near[x].filter((y) => y !== up[x]).map((y) => down[y]).sort((a, b) => b - a);
    for (let i = 0; i < sides.length; i++) down[x] = Math.max(down[x], d[x] + sides[i] + i + 1);
  }
  const above = new Array(n).fill(0);
  const out = new Array(n).fill(0);
  for (const x of order) {
    const sides = near[x].map((y) => [y === up[x] ? above[x] : down[y], y]).sort((a, b) => b[0] - a[0]);
    const deg = sides.length;
    const before = new Array(deg + 1).fill(0);
    const after = new Array(deg + 2).fill(0);
    for (let i = 1; i <= deg; i++) before[i] = Math.max(before[i - 1], sides[i - 1][0] + i);
    for (let i = deg; i >= 1; i--) after[i] = Math.max(after[i + 1], sides[i - 1][0] + i);
    if (deg) out[x] = d[x] + before[deg];
    for (let i = 1; i <= deg; i++) {
      const y = sides[i - 1][1];
      if (y !== up[x] && deg > 1) above[y] = d[x] + Math.max(before[i - 1], after[i + 1] - 1);
    }
  }
  return out;
}

const n = data[0];
const d = data.slice(1, n + 1);
const u = [];
const v = [];
for (let i = 0; i < n - 1; i++) {
  u.push(data[n + 1 + 2 * i]);
  v.push(data[n + 2 + 2 * i]);
}
console.log(spreadTimes(d, u, v).join(" "));
