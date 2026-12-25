const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the smallest cost, or -1 if it is above limit.
function matchCost(a, b, change, open, step, limit) {
  const n = a.length;
  const m = b.length;
  const width = Math.max(0, Math.floor((limit - open) / step));
  if (Math.abs(n - m) > width) return -1;
  const p = Buffer.from(a);
  const q = Buffer.from(b);
  const mid = width + 1;
  const cells = 2 * width + 3;
  const goal = mid + n - m;
  const all = [];
  const inA = [];
  const inB = [];
  for (let c = 0; c <= limit; c++) {
    const row = c > 0 ? all[c - 1].slice() : new Int32Array(cells).fill(-1);
    const openA = new Int32Array(cells).fill(-1);
    const openB = new Int32Array(cells).fill(-1);
    const reach = Math.min(width, Math.floor(Math.max(0, c - open) / step));
    for (let at = mid - reach; at <= mid + reach; at++) {
      const d = at - mid;
      const old = row[at];
      let far = c === 0 ? 0 : old;
      if (c >= change) {
        const x = all[c - change][at];
        if (x >= 0 && x >= far && x < n && x - d < m) far = x + 1;
      }
      if (c >= open + step) {
        const fresh = all[c - open - step];
        let x = Math.max(fresh[at - 1], inA[c - step][at - 1]);
        if (x >= 0 && x < n) {
          openA[at] = x + 1;
          far = Math.max(far, x + 1);
        }
        x = Math.max(fresh[at + 1], inB[c - step][at + 1]);
        if (x >= 0 && x - d <= m) {
          openB[at] = x;
          far = Math.max(far, x);
        }
      }
      if (far > old) {
        let i = far;
        let j = far - d;
        while (i < n && j < m && p[i] === q[j]) {
          i++;
          j++;
        }
        row[at] = i;
      }
    }
    all.push(row);
    inA.push(openA);
    inB.push(openB);
    if (row[goal] === n) return c;
  }
  return -1;
}

const [change, open, step, limit] = data.slice(2, 6).map(Number);
console.log(String(matchCost(data[6], data[7], change, open, step, limit)));
