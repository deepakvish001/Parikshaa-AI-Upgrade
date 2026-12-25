const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minCharge(n, L, R, a) {
  const huge = 1e18;
  const low = new Float64Array(1 << 18).fill(huge);
  const add = new Float64Array(1 << 18);
  function change(x, l, r, lo, hi, v) {
    if (hi < l || r < lo) return;
    if (lo <= l && r <= hi) {
      low[x] += v;
      add[x] += v;
      return;
    }
    const m = (l + r) >> 1;
    change(2 * x, l, m, lo, hi, v);
    change(2 * x + 1, m + 1, r, lo, hi, v);
    low[x] = Math.min(low[2 * x], low[2 * x + 1]) + add[x];
  }
  function put(x, l, r, at, v) {
    if (l === r) {
      low[x] = v;
      return;
    }
    const m = (l + r) >> 1;
    if (at <= m) put(2 * x, l, m, at, v - add[x]);
    else put(2 * x + 1, m + 1, r, at, v - add[x]);
    low[x] = Math.min(low[2 * x], low[2 * x + 1]) + add[x];
  }
  function ask(x, l, r, lo, hi) {
    if (hi < l || r < lo) return 2e18;
    if (lo <= l && r <= hi) return low[x];
    const m = (l + r) >> 1;
    return Math.min(ask(2 * x, l, m, lo, hi), ask(2 * x + 1, m + 1, r, lo, hi)) + add[x];
  }
  const dp = new Array(n + 1).fill(huge);
  dp[0] = 0;
  const st = [];
  for (let i = 1; i <= n; i++) {
    const v = a[i - 1];
    while (st.length && a[st[st.length - 1] - 1] <= v) {
      const k = st.pop();
      change(1, 0, n, st.length ? st[st.length - 1] : 0, k - 1, v - a[k - 1]);
    }
    st.push(i);
    const j = i - L;
    if (j >= 0 && dp[j] < huge) {
      let lo = 0, hi = st.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (st[mid] > j) hi = mid;
        else lo = mid + 1;
      }
      put(1, 0, n, j, dp[j] + a[st[lo] - 1]);
    }
    if (i >= L) {
      const value = ask(1, 0, n, Math.max(0, i - R), i - L);
      if (value < huge / 2) dp[i] = value;
    }
  }
  return dp[n] < huge ? dp[n] : -1;
}

const [n, L, R] = data;
console.log(String(minCharge(n, L, R, data.slice(3))));
