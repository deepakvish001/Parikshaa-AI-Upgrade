const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// loads[i] = [a, b, w]. Return the smallest time.
function fastestTrip(cap, start, up, down, loads) {
  const k = loads.length;
  const m = 2 * k + 1;
  const place = [start];
  for (const [a, b] of loads) place.push(a, b);
  const power = [1];
  for (let i = 0; i < k; i++) power.push(power[i] * 3);
  const dp = new Float64Array(power[k] * m).fill(-1);
  dp[0] = 0;
  for (let code = 0; code < power[k]; code++) {
    const digits = power.slice(0, k).map((p) => Math.floor(code / p) % 3);
    let weight = 0;
    for (let i = 0; i < k; i++) if (digits[i] === 1) weight += loads[i][2];
    for (let at = 0; at < m; at++) {
      const time = dp[code * m + at];
      if (time < 0) continue;
      for (let i = 0; i < k; i++) {
        const d = digits[i];
        if (d === 2 || (d === 0 && weight + loads[i][2] > cap)) continue;
        const to = 2 * i + 1 + d;
        const total = time + (place[to] > place[at] ? (place[to] - place[at]) * up : (place[at] - place[to]) * down);
        const slot = (code + power[i]) * m + to;
        if (dp[slot] < 0 || total < dp[slot]) dp[slot] = total;
      }
    }
  }
  let best = -1;
  for (let at = 0; at < m; at++) {
    const time = dp[(power[k] - 1) * m + at];
    if (time >= 0 && (best < 0 || time < best)) best = time;
  }
  return best;
}

const [k, cap, start, up, down] = data;
const loads = [];
for (let i = 0; i < k; i++) loads.push(data.slice(5 + 3 * i, 8 + 3 * i));
console.log(fastestTrip(cap, start, up, down, loads));
