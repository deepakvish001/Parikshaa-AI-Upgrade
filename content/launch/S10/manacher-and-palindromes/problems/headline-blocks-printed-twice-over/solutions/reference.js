const s = require("fs").readFileSync(0, "utf8").trim();

function doubledPieces(s) {
  const t = "#" + s.split("").join("#") + "#";
  const m = t.length;
  const d = new Int32Array(m);
  let left = 0;
  let right = -1;
  for (let i = 0; i < m; i++) {
    let k = i > right ? 0 : Math.min(d[left + right - i], right - i);
    while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] === t[i + k + 1]) k++;
    d[i] = k;
    if (i + k > right) {
      left = i - k;
      right = i + k;
    }
  }
  const head = new Int32Array(2 * m).fill(-1);
  const next = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    next[i] = head[i + d[i]];
    head[i + d[i]] = i;
  }
  const tree = new Int32Array(m + 1);
  for (let p = 1; p <= m; p++) tree[p] = p & -p;
  const below = (p) => {
    let got = 0;
    for (; p > 0; p &= p - 1) got += tree[p];
    return got;
  };
  let total = 0;
  let gone = 0;
  for (let gap = 2; gap < m - 1; gap += 2) {
    for (; gone < gap; gone++)
      for (let i = head[gone]; i >= 0; i = next[i]) for (let p = i + 1; p <= m; p += p & -p) tree[p]--;
    const half = d[gap] >> 1;
    total += below(gap) - below(gap - half);
  }
  return total;
}

console.log(String(doubledPieces(s)));
