const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const M = 1000000007;
function zValues(s) {
  const n = s.length;
  const z = new Int32Array(n);
  for (let i = 1, l = 0, r = 0; i < n; i++) {
    let k = i < r ? Math.min(r - i, z[i - l]) : 0;
    while (i + k < n && s[k] === s[i + k]) k++;
    z[i] = k;
    if (i + k > r) {
      l = i;
      r = i + k;
    }
  }
  return z;
}

function countCuts(p, t) {
  const n = t.length;
  const m = p.length;
  const reverse = (s) => s.split("").reverse().join("");
  const front = zValues(p + "#" + t);
  const back = zValues(reverse(p) + "#" + reverse(t));
  const tree = new Array(n + 2).fill(0);
  const total = new Array(n + 2).fill(0);
  const ways = new Array(n + 1).fill(0);
  const head = new Int32Array(n + 2).fill(-1);
  const next = new Int32Array(n + 1);
  ways[0] = 1;
  for (let b = 1; b <= n; b++) {
    const a = b - 1;
    total[b] = (total[a] + ways[a]) % M;
    const reach = front[m + 1 + a];
    if (reach > 0) {
      for (let i = a + 1; i <= n; i += i & -i) tree[i] += ways[a];
      next[a] = head[a + reach + 1];
      head[a + reach + 1] = a;
    }
    for (let old = head[b]; old >= 0; old = next[old])
      for (let i = old + 1; i <= n; i += i & -i) tree[i] -= ways[old];
    const low = b - back[m + 1 + (n - b)];
    let found = total[b] - total[low] + M;
    for (let i = low; i > 0; i &= i - 1) found += tree[i];
    ways[b] = found % M;
  }
  return ways[n];
}

console.log(String(countCuts(data[0], data[1])));
