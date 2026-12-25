const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events: array of [kind, x, y, d]. Return the answers to the kind 2 events in order.
function filesNearby(e) {
  const vals = [...new Set(e.filter((v) => v[0] === 1).map((v) => v[1] - v[2]))].sort((a, b) => a - b);
  const top = vals.length;
  const upTo = (v) => {
    let lo = 0, hi = top;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (vals[mid] <= v) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const st = [];
  let asked = 0;
  for (const [kind, x, y, d] of e) {
    const u = x + y, v = x - y;
    if (kind === 1) {
      st.push({ key: 2 * u, lo: upTo(v), hi: 0, who: -1, sign: 0 });
    } else {
      const lo = upTo(v - d - 1), hi = upTo(v + d);
      st.push({ key: 2 * (u - d - 1) + 1, lo, hi, who: asked, sign: -1 });
      st.push({ key: 2 * (u + d) + 1, lo, hi, who: asked, sign: 1 });
      asked++;
    }
  }
  const m = st.length;
  const key = Int32Array.from(st, (s) => s.key);
  const res = new Array(asked).fill(0);
  const tree = new Int32Array(top + 1);
  const order = new Int32Array(m), merged = new Int32Array(m), used = new Int32Array(m);
  for (let i = 0; i < m; i++) order[i] = i;
  for (let width = 1; width < m; width *= 2) {
    for (let start = 0; start + width < m; start += 2 * width) {
      const mid = start + width, end = Math.min(start + 2 * width, m);
      let i = start, out = start, usedCount = 0;
      for (let q = mid; q < end; q++) {
        const j = order[q];
        while (i < mid && key[order[i]] < key[j]) {
          const t = order[i++];
          merged[out++] = t;
          if (key[t] & 1) continue;
          used[usedCount++] = st[t].lo;
          for (let k = st[t].lo; k <= top; k += k & -k) tree[k]++;
        }
        merged[out++] = j;
        if (!(key[j] & 1)) continue;
        let s = 0;
        for (let k = st[j].hi; k > 0; k &= k - 1) s += tree[k];
        for (let k = st[j].lo; k > 0; k &= k - 1) s -= tree[k];
        res[st[j].who] += st[j].sign * s;
      }
      for (let c = 0; c < usedCount; c++)
        for (let k = used[c]; k <= top && tree[k]; k += k & -k) tree[k] = 0;
      while (i < mid) merged[out++] = order[i++];
      for (let t = start; t < end; t++) order[t] = merged[t];
    }
  }
  return res;
}

const q = data[0];
const events = [];
for (let i = 0, at = 1; i < q; i++) {
  const kind = data[at];
  events.push([kind, data[at + 1], data[at + 2], kind === 2 ? data[at + 3] : 0]);
  at += kind === 2 ? 4 : 3;
}
console.log(filesNearby(events).join("\n"));
