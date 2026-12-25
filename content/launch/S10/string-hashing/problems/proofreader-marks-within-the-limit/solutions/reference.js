const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestMarks(s, t, k) {
  const n = s.length;
  const m = t.length;
  const goal = n - m;
  if (Math.abs(goal) > k) return -1;
  const slide = (x, y) => {
    const limit = Math.min(n - x, m - y);
    let got = 0;
    let step = 16;
    while (got < limit) {
      const take = Math.min(step, limit - got);
      if (s.substring(x + got, x + got + take) === t.substring(y + got, y + got + take)) {
        got += take;
        step *= 2;
      } else if (take === 1) break;
      else step = take >> 1;
    }
    return x + got;
  };
  const none = -1000000000;
  const mid = k + 2;
  const last = new Int32Array(2 * k + 5).fill(none);
  const now = new Int32Array(2 * k + 5).fill(none);
  last[mid] = slide(0, 0);
  if (goal === 0 && last[mid] === n) return 0;
  for (let e = 1; e <= k; e++) {
    for (let d = -e; d <= e; d++) {
      if (d < -m || d > n) continue;
      const here = last[mid + d];
      let x = Math.max(here + 1, last[mid + d - 1] + 1, last[mid + d + 1]);
      if (here >= 0) {
        const y = here - d;
        if (here + 1 < n && y + 1 < m && s[here] === t[y + 1] && s[here + 1] === t[y]) x = Math.max(x, here + 2);
      }
      x = Math.min(x, n, m + d);
      if (x < 0 || x < d) continue;
      now[mid + d] = slide(x, x - d);
    }
    last.set(now);
    if (last[mid + goal] === n) return e;
  }
  return -1;
}

console.log(fewestMarks(data[1], data[2], Number(data[0])));
