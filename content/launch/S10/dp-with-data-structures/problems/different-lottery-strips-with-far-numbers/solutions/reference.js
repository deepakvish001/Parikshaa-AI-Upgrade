function countStrips(n, D, a) {
  const MOD = 1000000007;
  const values = Array.from(new Set(a)).sort((x, y) => x - y);
  const m = values.length;
  const tree = new Array(m + 1).fill(0);
  const current = new Array(m).fill(0);
  const below = (x) => {
    let lo = 0, hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (values[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let total = 0;
  for (const x of a) {
    const p = below(x), lo = below(x - D + 1), hi = below(x + D);
    let near = 0;
    if (hi > lo) {
      for (let i = hi; i > 0; i -= i & -i) near += tree[i];
      for (let i = lo; i > 0; i -= i & -i) near -= tree[i];
    }
    const fresh = (((1 + total - near) % MOD) + MOD) % MOD;
    const change = (fresh - current[p] + MOD) % MOD;
    current[p] = fresh;
    total = (total + change) % MOD;
    for (let i = p + 1; i <= m; i += i & -i) tree[i] += change;
  }
  return total;
}

function main() {
  const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
  console.log(String(countStrips(data[0], data[1], data.slice(2))));
}

main();
