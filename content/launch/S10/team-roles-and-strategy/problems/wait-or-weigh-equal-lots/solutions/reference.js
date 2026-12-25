const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// every lot needs p minutes; lot i arrives at r[i] and must be done by d[i]
function closingMinute(p, r, d) {
  const n = r.length;
  const lots = r.map((x, i) => [x, d[i]]).sort((a, b) => a[0] - b[0]);
  const dues = [...new Set(d)].sort((a, b) => a - b);
  const start = dues.slice();
  const number = new Map(dues.map((x, k) => [x, k]));
  const gaps = []; // [low, high]: no start strictly inside; rightmost first
  const m = dues.length;
  let first = m;
  for (let i = n - 1; i >= 0;) {
    const release = lots[i][0];
    while (i >= 0 && lots[i][0] === release) {
      const k = number.get(lots[i][1]);
      first = Math.min(first, k);
      for (let j = k; j < m; j++) {
        let s = start[j] - p;
        let lo = 0, hi = gaps.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (gaps[mid][1] > s) lo = mid + 1;
          else hi = mid;
        }
        if (lo > 0 && gaps[lo - 1][0] < s) s = gaps[lo - 1][0];
        start[j] = s;
      }
      i--;
    }
    let latest = Infinity;
    for (let j = first; j < m; j++) latest = Math.min(latest, start[j]);
    if (latest < release) return -1;
    if (latest < release + p) {
      const low = latest - p;
      let high = release;
      while (gaps.length && high > gaps[gaps.length - 1][0]) high = Math.max(high, gaps.pop()[1]);
      gaps.push([low, high]);
    }
  }
  let now = 0, at = 0, gap = gaps.length - 1;
  const waiting = [];
  for (let done = 0; done < n; done++) {
    if (!waiting.length) now = Math.max(now, lots[at][0]);
    while (gap >= 0 && gaps[gap][1] <= now) gap--;
    if (gap >= 0 && gaps[gap][0] < now) now = gaps[gap][1];
    while (at < n && lots[at][0] <= now) waiting.push(lots[at++][1]);
    let best = 0;
    for (let k = 1; k < waiting.length; k++) if (waiting[k] < waiting[best]) best = k;
    const due = waiting[best];
    waiting[best] = waiting[waiting.length - 1];
    waiting.pop();
    if (now + p > due) return -1;
    now += p;
  }
  return now;
}

const n = data[0];
const r = [], d = [];
for (let i = 0; i < n; i++) {
  r.push(data[2 + 2 * i]);
  d.push(data[3 + 2 * i]);
}
console.log(String(closingMinute(data[1], r, d)));
