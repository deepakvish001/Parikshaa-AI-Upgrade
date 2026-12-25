const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestGiveUp(limit, need) {
  const n = need.length;
  const order = need.map((_, i) => i).sort((a, b) => need[a] - need[b]);
  const cnt = new Float64Array(n + 1), tot = new Float64Array(n + 1);
  let top = 1;
  while (top * 2 <= n) top *= 2;
  let best = [0, 0, 0], at = 0;
  while (at < n) {
    const c = need[order[at]];
    for (; at < n && need[order[at]] === c; at++)
      for (let i = order[at] + 1; i <= n; i += i & -i) {
        cnt[i]++;
        tot[i] += c;
      }
    let caught = 0, used = 0, pos = 0;
    for (let step = top; step; step >>= 1) {
      const q = pos + step;
      if (q <= n && used + tot[q] + c * (q - caught - cnt[q]) <= limit) {
        pos = q;
        caught += cnt[q];
        used += tot[q];
      }
    }
    if (caught && caught >= best[0]) {
      let before = 0, spent = 0, i = 0;
      for (let step = top; step; step >>= 1) {
        const q = i + step;
        if (q <= n && before + cnt[q] < caught) {
          i = q;
          before += cnt[q];
          spent += tot[q];
        }
      }
      const last = spent + need[i] + c * (i - before);
      if (caught > best[0] || last < best[1]) best = [caught, last, c];
    }
  }
  return best;
}

const [n, limit] = data;
console.log(bestGiveUp(limit, data.slice(2, 2 + n)).join(" "));
