const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the visits of days 1..n; question k is (l[k], r[k]). Return q answers.
function goneAndBack(n, a, q, l, r) {
  const nxt = new Int32Array(n + 1), last = new Int32Array(35001), tree = new Int32Array(n + 1);
  for (let day = 1; day <= n; day++) {
    const e = a[day - 1];
    if (last[e]) nxt[last[e]] = day;
    last[e] = day;
  }
  const order = [...Array(q).keys()].sort((i, j) => l[i] - l[j]);
  const answer = new Array(q);
  let day = 1, added = 0;
  for (const k of order) {
    for (; day < l[k]; day++) {
      if (nxt[day]) {
        added++;
        for (let x = nxt[day]; x <= n; x += x & -x) tree[x]++;
      }
    }
    let below = 0;
    for (let x = r[k]; x > 0; x -= x & -x) below += tree[x];
    answer[k] = added - below;
  }
  return answer;
}

const n = data[0], q = data[1];
const a = data.slice(2, 2 + n);
const l = [], r = [];
for (let i = 0; i < q; i++) {
  l.push(data[2 + n + 2 * i]);
  r.push(data[3 + n + 2 * i]);
}
console.log(goneAndBack(n, a, q, l, r).join("\n"));
