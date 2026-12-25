const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cratesSold(L, C, a, b) {
  const n = a.length;
  const left = new Array(n).fill(0);
  let head = 0;
  let stored = 0;
  let sold = 0;
  for (let day = 0; day < n; day++) {
    left[day] = a[day];
    stored += a[day];
    let want = b[day];
    while (want > 0 && head <= day) {
      const take = Math.min(want, left[head]);
      left[head] -= take;
      want -= take;
      stored -= take;
      sold += take;
      if (left[head] === 0) head++;
    }
    const old = day - L + 1;
    if (old >= head) {
      stored -= left[old];
      head = old + 1;
    }
    while (stored > C) {
      const cut = Math.min(stored - C, left[head]);
      left[head] -= cut;
      stored -= cut;
      if (left[head] === 0) head++;
    }
  }
  return sold;
}

const [n, L, C] = d;
console.log(String(cratesSold(L, C, d.slice(3, 3 + n), d.slice(3 + n))));
