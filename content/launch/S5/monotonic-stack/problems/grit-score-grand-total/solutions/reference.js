const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

const MOD = 1000000007n;

// grit(l..r) = min(a[l..r]) * sum(a[l..r]). Each stretch is owned by its LEFTMOST minimum i:
// l in (L, i] with L = previous index with a <= a[i], r in [i, R) with R = next index with a < a[i].
// sum over those stretches of sum(a[l..r]) = (i - L) * (Q[R+1] - Q[i+1]) - (R - i) * (Q[i+1] - Q[L+1]).
// Products of two numbers below MOD pass 2^53, so the arithmetic is done with BigInt.
function totalGrit(a) {
  const n = a.length;
  const P = new Array(n + 1).fill(0n), Q = new Array(n + 2).fill(0n);
  for (let k = 0; k < n; k++) P[k + 1] = (P[k] + BigInt(a[k])) % MOD;
  for (let k = 0; k <= n; k++) Q[k + 1] = (Q[k] + P[k]) % MOD;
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
  let total = 0n;
  for (let i = 0; i < n; i++) {
    const L = left[i], R = right[i];
    const plus = (Q[R + 1] - Q[i + 1] + MOD) % MOD;
    const minus = (Q[i + 1] - Q[L + 1] + MOD) % MOD;
    const share = ((BigInt(i - L) * plus - BigInt(R - i) * minus) % MOD + MOD) % MOD;
    total = (total + BigInt(a[i]) * share) % MOD;
  }
  return total;
}

const n = data[0];
console.log(String(totalGrit(data.slice(1, 1 + n))));
