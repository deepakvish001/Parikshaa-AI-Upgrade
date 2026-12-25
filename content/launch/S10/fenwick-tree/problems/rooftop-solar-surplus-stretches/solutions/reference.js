const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// balance[0] is day 1. Return the number of good periods.
function surplusStretches(n, L, balance) {
  const total = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) total[i + 1] = total[i] + balance[i];
  const values = [...new Set(total)].sort((a, b) => a - b);
  const place = new Map(values.map((v, i) => [v, i + 1]));
  const size = values.length;
  const tree = new Int32Array(size + 1);
  let found = 0;
  for (let j = L; j <= n; j++) {
    for (let at = place.get(total[j - L]); at <= size; at += at & -at) tree[at]++;
    for (let at = place.get(total[j]) - 1; at > 0; at -= at & -at) found += tree[at];
  }
  return found;
}

const n = data[0];
console.log(String(surplusStretches(n, data[1], data.slice(2, 2 + n))));
