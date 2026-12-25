const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [1, i, x] box of pole i becomes x, [2, l, r] question.
function shortestKits(b, kit, events) {
  const full = (1 << b) - 1;
  const NONE = 1e9;
  const n = kit.length;
  let size = 1;
  while (size < n) size *= 2;
  const slots = 2 * size + 2;
  const len = new Int32Array(slots);
  const best = new Int32Array(slots);
  const np = new Int32Array(slots);
  const ns = new Int32Array(slots);
  const pm = new Int32Array(21 * slots);
  const pl = new Int32Array(21 * slots);
  const sm = new Int32Array(21 * slots);
  const sl = new Int32Array(21 * slots);
  const leaf = (t, x) => {
    len[t] = 1;
    best[t] = x === full ? 1 : NONE;
    np[t] = ns[t] = x ? 1 : 0;
    pm[21 * t] = sm[21 * t] = x;
    pl[21 * t] = sl[21 * t] = 1;
  };
  // copies the near list, then adds the parts that only the far list brings
  const chain = (mask, size_, count, res, near, far, shift) => {
    let k = count[near];
    for (let i = 0; i < k; i++) {
      mask[21 * res + i] = mask[21 * near + i];
      size_[21 * res + i] = size_[21 * near + i];
    }
    let have = k ? mask[21 * res + k - 1] : 0;
    for (let i = 21 * far, end = i + count[far]; i < end; i++) {
      if ((have | mask[i]) !== have) {
        have |= mask[i];
        mask[21 * res + k] = have;
        size_[21 * res + k] = shift + size_[i];
        k++;
      }
    }
    count[res] = k;
  };
  // res must be a different slot from a and c
  const join = (a, c, res) => {
    len[res] = len[a] + len[c];
    let low = Math.min(best[a], best[c]);
    if (ns[a] && np[c]) {
      const base = 21 * c;
      let j = base + np[c] - 1;
      const most = pm[j];
      for (let i = 21 * a, end = i + ns[a]; i < end; i++) {
        if ((sm[i] | most) !== full) continue;
        while (j > base && (sm[i] | pm[j - 1]) === full) j--;
        if (sl[i] + pl[j] < low) low = sl[i] + pl[j];
      }
    }
    best[res] = low;
    chain(pm, pl, np, res, a, c, len[a]);
    chain(sm, sl, ns, res, c, a, len[c]);
  };
  for (let i = 0; i < size; i++) leaf(size + i, i < n ? kit[i] : 0);
  for (let node = size - 1; node > 0; node--) join(2 * node, 2 * node + 1, node);
  const answers = [];
  for (const [t, x, y] of events) {
    if (t === 1) {
      let node = size + x - 1;
      leaf(node, y);
      for (node >>= 1; node > 0; node >>= 1) join(2 * node, 2 * node + 1, node);
      continue;
    }
    const first = [];
    const last = [];
    for (let lo = x - 1 + size, hi = y + size; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) first.push(lo++);
      if (hi & 1) last.push(--hi);
    }
    let total = 2 * size;
    let spare = total + 1;
    len[total] = np[total] = ns[total] = 0;
    best[total] = NONE;
    for (const node of first.concat(last.reverse())) {
      join(total, node, spare);
      [total, spare] = [spare, total];
    }
    answers.push(best[total] < NONE ? best[total] : -1);
  }
  return answers;
}

const [n, q, b] = data;
const kit = data.slice(3, 3 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(3 + n + 3 * i, 6 + n + 3 * i));
console.log(shortestKits(b, kit, events).join("\n"));
