const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fits(lots, late, budget, price, left) {
  let used = 0, cost = 0, size = 0;
  for (const x of lots) {
    used += x[1];
    if (x[2] > 0) {
      let at = size++;
      while (at > 0 && price[(at - 1) >> 1] > x[3]) {
        price[at] = price[(at - 1) >> 1];
        left[at] = left[(at - 1) >> 1];
        at = (at - 1) >> 1;
      }
      price[at] = x[3];
      left[at] = x[2];
    }
    while (used > x[0] + late) {
      if (size === 0) return false;
      const take = Math.min(left[0], used - x[0] - late);
      used -= take;
      cost += take * price[0];
      left[0] -= take;
      if (left[0] === 0) {
        size--;
        const p = price[size], l = left[size];
        let at = 0;
        while (2 * at + 1 < size) {
          let child = 2 * at + 1;
          if (child + 1 < size && price[child + 1] < price[child]) child++;
          if (price[child] >= p) break;
          price[at] = price[child];
          left[at] = left[child];
          at = child;
        }
        price[at] = p;
        left[at] = l;
      }
    }
    if (cost > budget) return false;
  }
  return true;
}

// lot i: t[i] minutes, truck at d[i], at most s[i] minutes can be saved at c[i] rupees each
function leastLate(budget, t, d, s, c) {
  const lots = t.map((need, i) => [d[i], need, s[i], c[i]]).sort((a, b) => a[0] - b[0]);
  const price = new Int32Array(t.length), left = new Int32Array(t.length);
  let low = 0, high = t.reduce((a, b) => a + b, 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (fits(lots, mid, budget, price, left)) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0];
const t = [], d = [], s = [], c = [];
for (let i = 0; i < n; i++) {
  t.push(data[2 + 4 * i]);
  d.push(data[3 + 4 * i]);
  s.push(data[4 + 4 * i]);
  c.push(data[5 + 4 * i]);
}
console.log(String(leastLate(data[1], t, d, s, c)));
