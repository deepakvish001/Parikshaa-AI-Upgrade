const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Each stretch is counted at its LEFTMOST busiest day. For day i that is every stretch that starts after
// left[i] (the previous day with footfall >= f[i]) and ends before right[i] (the next day with footfall > f[i]).
// The total stays below 5 * 10^15 < 2^53, so plain numbers are exact.
function steadyStretches(f, lo, hi) {
  const n = f.length;
  const left = new Array(n), right = new Array(n), st = [];
  for (let i = 0; i < n; i++) {
    while (st.length > 0 && f[st[st.length - 1]] < f[i]) st.pop();
    left[i] = st.length === 0 ? -1 : st[st.length - 1];
    st.push(i);
  }
  st.length = 0;
  for (let i = n - 1; i >= 0; i--) {
    while (st.length > 0 && f[st[st.length - 1]] <= f[i]) st.pop();
    right[i] = st.length === 0 ? n : st[st.length - 1];
    st.push(i);
  }
  let cnt = 0, total = 0;
  for (let i = 0; i < n; i++) {
    const ways = (i - left[i]) * (right[i] - i);
    if (lo <= f[i] && f[i] <= hi) {
      cnt += ways;
      total += ways * f[i];
    }
  }
  return [cnt, total];
}

const n = data[0], lo = data[1], hi = data[2];
const res = steadyStretches(data.slice(3, 3 + n), lo, hi);
console.log(res[0] + " " + res[1]);
