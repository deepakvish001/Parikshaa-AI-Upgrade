const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// road[i] < i is joined to i for i = 2..n, g[1..n] are the regiments. Return the count.
function meetingTrios(n, road, g) {
  const below = new Int32Array(n + 1).fill(1);
  const place = new Int32Array(n + 1);
  const free = new Int32Array(n + 1).fill(1);
  const up = new Int32Array(n);
  const turn = new Int32Array(n);
  for (let i = n; i > 1; i--) below[road[i]] += below[i];
  for (let i = 2; i <= n; i++) {
    const p = road[i];
    place[i] = free[p];
    free[p] += below[i];
    free[i] = place[i] + 1;
    up[place[i]] = place[p];
  }
  for (let i = 1; i <= n; i++) turn[place[i]] = g[i];
  const low = [up];
  for (let span = 1; 2 * span <= n; span *= 2) {
    const old = low[low.length - 1];
    const row = new Int32Array(n - 2 * span + 1);
    for (let t = 0; t < row.length; t++) row[t] = Math.min(old[t], old[t + span]);
    low.push(row);
  }
  const roads = new Float64Array(n);
  const tops = new Float64Array(n);
  const last = new Int32Array(n + 1).fill(-1);
  const top = new Int32Array(n + 1);
  for (let t = 0; t < n; t++) {
    const r = turn[t];
    roads[t]++;
    if (last[r] < 0) {
      top[r] = t;
    } else {
      const j = 31 - Math.clz32(t - last[r]);
      const meet = Math.min(low[j][last[r] + 1], low[j][t + 1 - (1 << j)]);
      roads[meet]--;
      top[r] = Math.min(top[r], meet);
    }
    last[r] = t;
  }
  for (let r = 1; r <= n; r++) {
    if (last[r] < 0) continue;
    roads[top[r]]--;
    tops[top[r]]++;
  }
  const trios = (a) => (a * (a - 1) * (a - 2)) / 6;
  let answer = 0;
  for (let t = n - 1; t >= 0; t--) {
    if (t > 0) roads[up[t]] += roads[t];
    answer += trios(roads[t] + tops[t]) - trios(roads[t]);
  }
  return answer;
}

const n = data[0];
const road = [0, 0, ...data.slice(1, n)];
const g = [0, ...data.slice(n)];
console.log(String(meetingTrios(n, road, g)));
