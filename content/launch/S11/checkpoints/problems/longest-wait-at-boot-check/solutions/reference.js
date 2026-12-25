const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[i] and k[i] describe change i. Return the q answers.
function longestWaits(q, t, k) {
  const minutes = [...new Set(t)].sort((x, y) => x - y);
  const place = new Map(minutes.map((x, i) => [x, i]));
  let half = 1;
  while (half < minutes.length) half *= 2;
  const gap = new Float64Array(half);
  const arrivals = new Float64Array(half);
  const sum = new Float64Array(2 * half);
  const pre = new Float64Array(2 * half);
  const suf = new Float64Array(2 * half);
  const best = new Float64Array(2 * half);
  let last = 0;
  minutes.forEach((x, i) => {
    gap[i] = x - last - 1;
    last = x;
    sum[half + i] = -1 - gap[i];
  });
  for (let v = half - 1; v > 0; v--) sum[v] = sum[2 * v] + sum[2 * v + 1];
  const answers = [];
  for (let step = 0; step < q; step++) {
    const i = place.get(t[step]);
    arrivals[i] += k[step];
    const own = arrivals[i] - 1;
    const leaf = half + i;
    sum[leaf] = own - gap[i];
    pre[leaf] = Math.max(0, own - gap[i]);
    suf[leaf] = best[leaf] = Math.max(0, own);
    for (let v = leaf >> 1; v > 0; v >>= 1) {
      const a = 2 * v;
      const b = a + 1;
      sum[v] = sum[a] + sum[b];
      pre[v] = Math.max(pre[a], sum[a] + pre[b]);
      suf[v] = Math.max(suf[b], sum[b] + suf[a]);
      best[v] = Math.max(best[a], best[b], suf[a] + pre[b]);
    }
    answers.push(best[1]);
  }
  return answers;
}

const q = data[0];
const t = [];
const k = [];
for (let i = 0; i < q; i++) {
  t.push(data[1 + 2 * i]);
  k.push(data[2 + 2 * i]);
}
console.log(longestWaits(q, t, k).join("\n"));
