const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function lower(a, size, x) {
  let lo = 0, hi = size;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function join(a, b) {
  if (a.size < b.size) [a, b] = [b, a];
  for (let i = 0; i < b.size; i++) {
    if (a.size === a.a.length) {
      const more = new Int32Array(a.size * 2 + 2);
      more.set(a.a);
      a.a = more;
    }
    const x = b.a[i], at = lower(a.a, a.size, x);
    a.a.copyWithin(at + 1, at, a.size);
    a.a[at] = x;
    a.size++;
  }
  return a;
}

// Return the number of different substrings that have three copies with no shared letter.
function countPhrases(s) {
  const n = s.length;
  const sa = Array.from({ length: n }, (_, i) => i);
  let rank = Array.from({ length: n }, (_, i) => s.charCodeAt(i));
  const key = new Float64Array(n), lcp = new Int32Array(n + 1);
  for (let step = 1; ; step *= 2) {
    for (let i = 0; i < n; i++) key[i] = rank[i] * 1000000 + (i + step < n ? rank[i + step] + 1 : 0);
    sa.sort((a, b) => key[a] - key[b]);
    rank[sa[0]] = 0;
    for (let i = 1; i < n; i++) rank[sa[i]] = rank[sa[i - 1]] + (key[sa[i - 1]] !== key[sa[i]] ? 1 : 0);
    if (rank[sa[n - 1]] === n - 1) break;
  }
  for (let i = 0, h = 0; i < n; i++) {
    if (rank[i] === 0) {
      h = 0;
      continue;
    }
    const j = sa[rank[i] - 1];
    while (i + h < n && j + h < n && s[i + h] === s[j + h]) h++;
    lcp[rank[i]] = h;
    if (h) h--;
  }
  let total = 0;
  const st = [{ depth: 0, size: 0, a: new Int32Array(1) }];
  for (let i = 1; i <= n; i++) {
    const h = lcp[i];
    let cur = { depth: 0, size: 1, a: Int32Array.of(sa[i - 1]) };
    while (st[st.length - 1].depth > h) {
      const depth = st[st.length - 1].depth;
      const pos = join(st.pop(), cur);
      const above = Math.max(h, st[st.length - 1].depth);
      let low = above, high = pos.size >= 3 ? depth : above;
      while (low < high) {
        const mid = (low + high + 1) >> 1;
        const second = lower(pos.a, pos.size, pos.a[0] + mid);
        if (second < pos.size && pos.a[second] + mid <= pos.a[pos.size - 1]) low = mid;
        else high = mid - 1;
      }
      total += low - above;
      cur = pos;
    }
    if (st[st.length - 1].depth === h) {
      const merged = join(st.pop(), cur);
      merged.depth = h;
      st.push(merged);
    } else {
      cur.depth = h;
      st.push(cur);
    }
  }
  return total;
}

console.log(String(countPhrases(data[0])));
