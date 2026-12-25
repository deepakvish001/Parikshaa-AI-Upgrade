const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pair i joins accounts u[i] and v[i]. Return the number of ways to direct all pairs.
function countWays(n, s, t, u, v) {
  const near = new Array(n).fill(0);
  for (let i = 0; i < u.length; i++) {
    near[u[i] - 1] |= 1 << (v[i] - 1);
    near[v[i] - 1] |= 1 << (u[i] - 1);
  }
  const size = 1 << n;
  const reach = new Int32Array(size), sign = new Int32Array(size);
  sign[0] = -1;
  for (let mask = 1; mask < size; mask++) {
    const x = 31 - Math.clz32(mask & -mask), rest = mask & (mask - 1);
    reach[mask] = reach[rest] | near[x];
    if (sign[rest] !== 0 && (near[x] & rest) === 0) sign[mask] = -sign[rest];
  }
  const start = 1 << (s - 1), end = 1 << (t - 1), full = size - 1;
  const ways = new Float64Array(size);
  ways[start] = 1;
  for (let group = 1; group < size; group++) {
    if ((group & start) === 0 || group === start) continue;
    const free = group ^ start;
    let total = 0;
    for (let sinks = free; sinks !== 0; sinks = (sinks - 1) & free)
      if (sign[sinks] !== 0 && (sinks & ~reach[group ^ sinks]) === 0) total += sign[sinks] * ways[group ^ sinks];
    ways[group] = total;
  }
  let answer = 0;
  const others = full ^ start ^ end;
  for (let extra = others; ; extra = (extra - 1) & others) {
    const sinks = extra | end, rest = full ^ sinks;
    if (sign[sinks] !== 0 && (sinks & ~reach[rest]) === 0) answer += sign[sinks] * ways[rest];
    if (extra === 0) break;
  }
  return answer;
}

const [n, m, s, t] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[4 + 2 * i]);
  v.push(data[5 + 2 * i]);
}
console.log(String(countWays(n, s, t, u, v)));
