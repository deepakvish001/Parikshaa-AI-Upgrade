const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// reading[0..n-1] are the meters of houses 1..n. ops[k] = [type, a, b]. Return the sums of type 3.
function wheelTotals(n, reading, ops) {
  const value = new Array(n + 1).fill(0);
  const tree = new Array(n + 1).fill(0);
  const live = new Uint8Array(n + 1);
  const put = (i, x) => {
    const delta = x - value[i];
    value[i] = x;
    live[i] = x ? 1 : 0;
    for (; i <= n; i += i & -i) tree[i] += delta;
  };
  const prefix = (i) => {
    let total = 0;
    for (; i; i &= i - 1) total += tree[i];
    return total;
  };
  for (let i = 1; i <= n; i++) put(i, reading[i - 1]);
  const out = [];
  for (const [t, a, b] of ops) {
    if (t === 1) {
      for (let i = live.indexOf(1, a); i >= 0 && i <= b; i = live.indexOf(1, i + 1)) {
        let p = 1;
        while (p * 10 <= value[i]) p *= 10;
        put(i, value[i] % p);
      }
    } else if (t === 2) {
      put(a, b);
    } else {
      out.push(prefix(b) - prefix(a - 1));
    }
  }
  return out;
}

const n = data[0], q = data[1];
const ops = [];
for (let k = 0; k < q; k++) ops.push(data.slice(2 + n + 3 * k, 5 + n + 3 * k));
console.log(wheelTotals(n, data.slice(2, 2 + n), ops).join(" "));
