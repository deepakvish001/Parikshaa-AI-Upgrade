const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] calls close the complaint of customer i + 1. Return the closing call of each.
function closingCall(a) {
  const n = a.length;
  const tree = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) tree[i] = i & -i;
  const order = a.map((_, i) => i).sort((x, y) => a[x] - a[y] || x - y);
  const done = new Array(n).fill(0);
  let closedSum = 0, at = 0;
  while (at < n) {
    const v = a[order[at]];
    let end = at;
    while (end < n && a[order[end]] === v) end++;
    const alive = n - at;
    const before = closedSum + alive * (v - 1);
    for (let t = at; t < end; t++) {
      const i = order[t];
      let left = 0;
      for (let x = i + 1; x; x &= x - 1) left += tree[x];
      done[i] = before + (v % 2 === 1 ? left : alive - left + 1);
    }
    for (let t = at; t < end; t++)
      for (let x = order[t] + 1; x <= n; x += x & -x) tree[x]--;
    closedSum += v * (end - at);
    at = end;
  }
  return done;
}

console.log(closingCall(data.slice(1)).join(" "));
