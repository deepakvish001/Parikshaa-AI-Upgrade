function bestEarning(n, U, D, h, w) {
  const widths = Array.from(new Set(h)).sort((a, b) => a - b);
  const m = widths.length;
  const low = new Array(m + 1).fill(-Infinity);
  const high = new Array(m + 1).fill(-Infinity);
  const update = (t, i, v) => {
    for (; i <= m; i += i & -i) if (t[i] < v) t[i] = v;
  };
  const query = (t, i) => {
    let v = -Infinity;
    for (; i > 0; i -= i & -i) if (t[i] > v) v = t[i];
    return v;
  };
  let answer = 0;
  for (let i = 0; i < n; i++) {
    let lo = 0, hi = m - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (widths[mid] < h[i]) lo = mid + 1;
      else hi = mid;
    }
    const p = lo + 1;
    const narrower = query(low, p) - U * h[i];
    const wider = query(high, m + 1 - p) + D * h[i];
    const best = w[i] + Math.max(0, narrower, wider);
    answer = Math.max(answer, best);
    update(low, p, best + U * h[i]);
    update(high, m + 1 - p, best - D * h[i]);
  }
  return answer;
}

function main() {
  const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
  const [n, U, D] = data;
  console.log(String(bestEarning(n, U, D, data.slice(3, 3 + n), data.slice(3 + n))));
}

main();
