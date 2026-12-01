const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Number of (x, y) with 1 <= x <= a, 1 <= y <= b and x + y - 1 <= W. All values stay far below 2^53.
function pairsWithin(a, b, W) {
  const A = Math.min(a, W);
  const c = Math.max(0, Math.min(W - b + 1, A));
  const full = c * b;
  const lo = W - A + 1, hi = W - c;
  const part = hi >= lo ? (hi * (hi + 1)) / 2 - ((lo - 1) * lo) / 2 : 0;
  return full + part;
}

// Each combo is owned by its LEFTMOST cheapest dish i: it starts after L (previous dish with price <= a[i])
// and ends before R (next dish with price < a[i]). The total stays below 5 * 10^15 < 2^53.
function shortComboTotal(a, W) {
  const n = a.length;
  const left = new Array(n), right = new Array(n), st = [];
  for (let i = 0; i < n; i++) {
    while (st.length > 0 && a[st[st.length - 1]] > a[i]) st.pop();
    left[i] = st.length === 0 ? -1 : st[st.length - 1];
    st.push(i);
  }
  st.length = 0;
  for (let i = n - 1; i >= 0; i--) {
    while (st.length > 0 && a[st[st.length - 1]] >= a[i]) st.pop();
    right[i] = st.length === 0 ? n : st[st.length - 1];
    st.push(i);
  }
  let total = 0;
  for (let i = 0; i < n; i++) total += pairsWithin(i - left[i], right[i] - i, W) * a[i];
  return total;
}

const n = data[0], W = data[1];
console.log(String(shortComboTotal(data.slice(2, 2 + n), W)));
