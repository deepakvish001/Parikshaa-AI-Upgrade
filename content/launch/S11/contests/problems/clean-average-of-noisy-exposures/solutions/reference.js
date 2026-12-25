const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// requests are [l, r, k], 1-based. Return a list of [count, sum].
function clippedTotals(n, a, requests) {
  const vals = Int32Array.from([...new Set(a)]).sort();
  const size = vals.length;
  const cap = 2000000;
  const left = new Int32Array(cap), right = new Int32Array(cap), cnt = new Int32Array(cap);
  const sum = new Float64Array(cap);
  let used = 0;
  const lower = (x) => {
    let lo = 0, hi = size;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (vals[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const add = (old, lo, hi, pos, value) => {
    const id = ++used;
    left[id] = left[old];
    right[id] = right[old];
    cnt[id] = cnt[old] + 1;
    sum[id] = sum[old] + value;
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pos <= mid) left[id] = add(left[old], lo, mid, pos, value);
      else right[id] = add(right[old], mid + 1, hi, pos, value);
    }
    return id;
  };
  const kth = (x, y, k) => {
    let lo = 0, hi = size - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const here = cnt[left[y]] - cnt[left[x]];
      if (k < here) {
        x = left[x];
        y = left[y];
        hi = mid;
      } else {
        k -= here;
        x = right[x];
        y = right[y];
        lo = mid + 1;
      }
    }
    return vals[lo];
  };
  const below = (x, y, pos) => {
    if (pos >= size) return [cnt[y] - cnt[x], sum[y] - sum[x]];
    let lo = 0, hi = size - 1, count = 0, total = 0;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pos <= mid) {
        x = left[x];
        y = left[y];
        hi = mid;
      } else {
        count += cnt[left[y]] - cnt[left[x]];
        total += sum[left[y]] - sum[left[x]];
        x = right[x];
        y = right[y];
        lo = mid + 1;
      }
    }
    return [count, total];
  };
  const root = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) root[i + 1] = add(root[i], 0, size - 1, lower(a[i]), a[i]);
  const answers = [];
  for (const [l, r, k] of requests) {
    const x = root[l - 1], y = root[r];
    const h = (r - l + 2) >> 1;
    const m = kth(x, y, h - 1);
    let low = 0, high = h - 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (m - kth(x, y, mid) <= kth(x, y, mid + h - 1) - m) high = mid;
      else low = mid + 1;
    }
    let d = kth(x, y, low + h - 1) - m;
    if (low > 0) d = Math.min(d, m - kth(x, y, low - 1));
    const first = below(x, y, lower(m - k * d));
    const last = below(x, y, lower(m + k * d + 1));
    answers.push([last[0] - first[0], last[1] - first[1]]);
  }
  return answers;
}

const n = data[0], q = data[1];
const a = data.slice(2, n + 2);
const requests = [];
for (let i = 0; i < q; i++) requests.push(data.slice(n + 2 + 3 * i, n + 5 + 3 * i));
console.log(clippedTotals(n, a, requests).map((p) => p.join(" ")).join("\n"));
