const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// queries holds [l, r], 1-based. Return one length for each.
function clippingOpenings(p, t, queries) {
  const m = p.length, n = t.length;
  const pi = new Int32Array(m + 1);
  let k = 0;
  for (let i = 1; i < m; i++) {
    while (k > 0 && p[i] !== p[k]) k = pi[k];
    if (p[i] === p[k]) k++;
    pi[i + 1] = k;
  }
  const state = new Int32Array(n);
  k = 0;
  for (let i = 0; i < n; i++) {
    if (k === m) k = pi[k];
    while (k > 0 && t[i] !== p[k]) k = pi[k];
    if (t[i] === p[k]) k++;
    state[i] = k;
  }
  return queries.map(([l, r]) => {
    const lim = r - l + 1;
    let k = state[r - 1];
    while (k > lim) {
      const d = k - pi[k];
      if (2 * d <= k) {
        const low = d + (k % d);
        if (lim >= low) k -= Math.floor((k - lim + d - 1) / d) * d;
        else k = pi[low];
      } else {
        k = pi[k];
      }
    }
    return k;
  });
}

const q = Number(data[2]);
const queries = [];
for (let i = 0; i < q; i++) queries.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(clippingOpenings(data[0], data[1], queries).join(" "));
