const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the note of customer i. Return the number of good shifts.
function goodShifts(a) {
  const n = a.length;
  let size = 1;
  while (size < n) size *= 2;
  const FAR = 1000000000;
  const top = new Int32Array(2 * size).fill(-FAR);
  const low = new Int32Array(2 * size).fill(FAR);
  const worst = new Int32Array(2 * size).fill(FAR);
  const A = new Int32Array(n + 1);
  const B = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    A[i + 1] = A[i] + (a[i] === 50 ? 1 : -1);
    B[i + 1] = B[i] + (a[i] === 200 ? 1 : a[i] === 100 ? -1 : 0);
    top[size + i] = B[i + 1];
    low[size + i] = A[i + 1];
    worst[size + i] = A[i + 1] - 2 * B[i + 1];
  }
  for (let p = size - 1; p > 0; p--) {
    top[p] = Math.max(top[2 * p], top[2 * p + 1]);
    low[p] = Math.min(low[2 * p], low[2 * p + 1]);
    worst[p] = Math.min(worst[2 * p], worst[2 * p + 1], low[2 * p + 1] - 2 * top[2 * p]);
  }
  let good = 0;
  for (let l = 0; l < n; l++) {
    const need = A[l] - 2 * B[l];
    let high = B[l];
    let p = size + l;
    let end = n;
    while (true) {
      while (!(p & 1)) p >>= 1;
      if (worst[p] >= need && low[p] - 2 * high >= need) {
        high = Math.max(high, top[p]);
        p++;
        if (!(p & (p - 1))) break;
        continue;
      }
      while (p < size) {
        p *= 2;
        if (worst[p] >= need && low[p] - 2 * high >= need) {
          high = Math.max(high, top[p]);
          p++;
        }
      }
      end = Math.min(n, p - size);
      break;
    }
    good += end - l;
  }
  return good;
}

console.log(String(goodShifts(data.slice(1))));
