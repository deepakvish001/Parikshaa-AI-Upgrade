const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [1, i, 0] switch meter i, [2, i, x] new reading, [3, l, r] walk.
function inspectionTotals(k, reading, events) {
  const n = reading.length;
  let size = 1;
  while (size < n) size *= 2;
  const cnt = new Int32Array(2 * size);
  const sums = new Float64Array(2 * size * k);
  const value = reading.slice();
  const cut = new Uint8Array(n);
  const pull = (node) => {
    const left = 2 * node;
    const shift = cnt[left] % k;
    cnt[node] = cnt[left] + cnt[left + 1];
    for (let j = 0; j < k; j++) {
      const t = (j + shift) % k;
      sums[node * k + t] = sums[left * k + t] + sums[(left + 1) * k + j];
    }
  };
  for (let i = 0; i < n; i++) {
    cnt[size + i] = 1;
    sums[(size + i) * k] = value[i];
  }
  for (let node = size - 1; node > 0; node--) pull(node);
  const answers = [];
  for (const [t, a, b] of events) {
    if (t !== 3) {
      const i = a - 1;
      if (t === 1) cut[i] ^= 1;
      else value[i] = b;
      cnt[size + i] = cut[i] ? 0 : 1;
      sums[(size + i) * k] = cut[i] ? 0 : value[i];
      for (let node = (size + i) >> 1; node > 0; node >>= 1) pull(node);
      continue;
    }
    const first = [];
    const last = [];
    for (let lo = a - 1 + size, hi = b + size; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) first.push(lo++);
      if (hi & 1) last.push(--hi);
    }
    let before = 0;
    let total = 0;
    for (const node of first.concat(last.reverse())) {
      total += sums[node * k + ((k - 1 - (before % k) + k) % k)];
      before += cnt[node];
    }
    answers.push(total);
  }
  return answers;
}

const [n, q, k] = data;
const reading = data.slice(3, 3 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(3 + n + 3 * i, 6 + n + 3 * i));
console.log(inspectionTotals(k, reading, events).join("\n"));
