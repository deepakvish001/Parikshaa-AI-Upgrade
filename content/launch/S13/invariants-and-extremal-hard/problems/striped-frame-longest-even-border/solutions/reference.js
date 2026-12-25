const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the best frame length for every query [l, r] (1-based), 0 when there is none.
function evenFrames(a, queries) {
  const n = a.length;
  const total = [0], odds = [0];
  for (const x of a) {
    total.push(total[total.length - 1] + x);
    odds.push(odds[odds.length - 1] + (x % 2));
  }
  const big = [a.map((_, i) => i)];
  const small = [a.map((x) => (x % 2 ? x : Infinity))];
  for (let half = 1; 2 * half <= n; half *= 2) {
    const b = big[big.length - 1], s = small[small.length - 1], b2 = [], s2 = [];
    for (let i = 0; i + 2 * half <= n; i++) {
      b2.push(a[b[i]] >= a[b[i + half]] ? b[i] : b[i + half]);
      s2.push(Math.min(s[i], s[i + half]));
    }
    big.push(b2);
    small.push(s2);
  }
  const longest = (l, r) => {
    const k = 31 - Math.clz32(r - l);
    const p = big[k][l], q = big[k][r - (1 << k)];
    return a[p] >= a[q] ? p : q;
  };
  return queries.map(([first, r]) => {
    const l = first - 1, k = 31 - Math.clz32(r - l);
    const odd = Math.min(small[k][l], small[k][r - (1 << k)]);
    let length = total[r] - total[l], oddLeft = odds[r] - odds[l];
    const parts = [[longest(l, r), l, r]];
    while (parts.length) {
      let at = 0;
      for (let i = 1; i < parts.length; i++) {
        if (a[parts[i][0]] > a[parts[at][0]]) at = i;
      }
      const [p, from, to] = parts[at];
      const top = a[p], cut = length % 2 ? odd : 0;
      if (top < length - top - cut && !(cut === top && oddLeft === 1)) return length - cut;
      length -= top;
      oddLeft -= top % 2;
      parts[at] = parts[parts.length - 1];
      parts.pop();
      if (from < p) parts.push([longest(from, p), from, p]);
      if (p + 1 < to) parts.push([longest(p + 1, to), p + 1, to]);
    }
    return 0;
  });
}

const [n, q] = data;
const queries = [];
for (let j = 0; j < q; j++) queries.push([data[2 + n + 2 * j], data[3 + n + 2 * j]]);
console.log(evenFrames(data.slice(2, 2 + n), queries).join("\n"));
