const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(x, y) {
  while (y) { const t = x % y; x = y; y = t; }
  return x;
}

function countRuns(a) {
  let total = 0;
  const g = new Array(64).fill(0);
  const first = new Array(64).fill(0);
  let size = 0;
  for (let r = 0; r < a.length; r++) {
    let m = 0;
    for (let i = 0; i < size; i++) {
      const h = common(g[i], a[r]);
      if (m === 0 || g[m - 1] !== h) {
        g[m] = h;
        first[m] = first[i];
        m++;
      }
    }
    if (m === 0 || g[m - 1] !== a[r]) {
      g[m] = a[r];
      first[m] = r;
      m++;
    }
    size = m;
    for (let i = 0; i < size; i++) {
      const end = i + 1 < size ? first[i + 1] - 1 : r;
      const start = r - g[i] + 1;
      if (first[i] <= start && start <= end) total++;
    }
  }
  return total;
}

console.log(String(countRuns(data.slice(1, data[0] + 1))));
