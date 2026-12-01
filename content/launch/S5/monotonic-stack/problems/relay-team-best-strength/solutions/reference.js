const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Strength of a squad = (weakest stamina) * (total stamina). For each player i, take the widest
// squad in which s[i] is the weakest: it runs between the nearest strictly smaller player on each side.
// Sums stay below 2^53, but the strength can reach 10^17, so the product is a BigInt.
function bestStrength(s) {
  const n = s.length;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + s[i];
  const left = new Array(n), right = new Array(n), st = [];
  for (let i = 0; i < n; i++) {
    while (st.length > 0 && s[st[st.length - 1]] >= s[i]) st.pop();
    left[i] = st.length === 0 ? -1 : st[st.length - 1];
    st.push(i);
  }
  st.length = 0;
  for (let i = n - 1; i >= 0; i--) {
    while (st.length > 0 && s[st[st.length - 1]] >= s[i]) st.pop();
    right[i] = st.length === 0 ? n : st[st.length - 1];
    st.push(i);
  }
  let best = 0n;
  for (let i = 0; i < n; i++) {
    const total = pre[right[i]] - pre[left[i] + 1];
    const strength = BigInt(s[i]) * BigInt(total);
    if (strength > best) best = strength;
  }
  return best;
}

const n = data[0];
console.log(String(bestStrength(data.slice(1, 1 + n))));
