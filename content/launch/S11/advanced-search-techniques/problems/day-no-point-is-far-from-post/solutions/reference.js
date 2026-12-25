const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[d] is the post opened on day d+1; requests[j] = [l, r, g]. Return the days (or -1).
function coverDays(p, requests) {
  const m = p.length;
  const q = requests.length;
  let size = 1;
  while (size < m) size *= 2;
  const spots = Float64Array.from(p).sort();
  const below = (v) => {
    let a = 0;
    let b = m;
    while (a < b) {
      const mid = (a + b) >> 1;
      if (spots[mid] < v) a = mid + 1;
      else b = mid;
    }
    return a;
  };
  const join = (a, b) => {
    if (a === null) return b;
    if (b === null) return a;
    return [a[0], b[1], Math.max(a[2], b[2], b[0] - a[1])];
  };
  const lo = new Array(q).fill(1);
  const hi = new Array(q).fill(m + 1);
  while (true) {
    const ask = Array.from({ length: m + 1 }, () => []);
    let active = false;
    for (let j = 0; j < q; j++) {
      if (lo[j] < hi[j]) {
        ask[(lo[j] + hi[j]) >> 1].push(j);
        active = true;
      }
    }
    if (!active) break;
    const tree = new Array(2 * size).fill(null);
    for (let day = 1; day <= m; day++) {
      let k = size + below(p[day - 1]);
      tree[k] = [p[day - 1], p[day - 1], 0];
      for (k >>= 1; k; k >>= 1) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
      for (const j of ask[day]) {
        const [l, r, g] = requests[j];
        let left = null;
        let right = null;
        for (let a = below(l) + size, b = below(r + 1) + size; a < b; a >>= 1, b >>= 1) {
          if (a & 1) left = join(left, tree[a++]);
          if (b & 1) right = join(tree[--b], right);
        }
        const all = join(left, right);
        if (all !== null && all[0] - l <= g && r - all[1] <= g && all[2] <= 2 * g) hi[j] = day;
        else lo[j] = day + 1;
      }
    }
  }
  return lo.map((d) => (d <= m ? d : -1));
}

const [m, q] = data;
const requests = [];
for (let j = 0; j < q; j++) requests.push(data.slice(2 + m + 3 * j, 5 + m + 3 * j));
console.log(coverDays(data.slice(2, 2 + m), requests).join("\n"));
