const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[i] cards have quality v[i]. For each cost return the best expected gain as [num, den] in lowest terms.
function bestGains(v, w, costs) {
  const rows = v.map((quality, i) => [quality, w[i]]).sort((a, b) => b[0] - a[0]);
  const m = rows.length;
  const cnt = [0], total = [0], needed = [];
  for (let i = 0; i < m; i++) {
    const [quality, cards] = rows[i];
    needed.push(total[i] - quality * cnt[i]);
    cnt.push(cnt[i] + cards);
    total.push(total[i] + quality * cards);
  }
  return costs.map((c) => {
    const budget = c * cnt[m];
    let low = 0, high = m;
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (needed[mid] <= budget) low = mid;
      else high = mid;
    }
    const num = total[high] - budget, den = cnt[high];
    let x = Math.abs(num), y = den;
    while (y) [x, y] = [y, x % y];
    return [num / x, den / x];
  });
}

const m = data[0];
const v = [], w = [];
for (let i = 0; i < m; i++) {
  v.push(data[2 + 2 * i]);
  w.push(data[3 + 2 * i]);
}
console.log(bestGains(v, w, data.slice(2 + 2 * m)).map((pair) => pair.join(" ")).join("\n"));
