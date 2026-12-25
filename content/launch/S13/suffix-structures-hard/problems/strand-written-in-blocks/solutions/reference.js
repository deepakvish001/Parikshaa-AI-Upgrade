const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Sort the suffixes of a list of numbers 0 .. classes - 1 by doubling.
function suffixOrder(code, classes) {
  const n = code.length;
  const order = new Int32Array(n);
  const second = Int32Array.from(code, (_, i) => i);
  const cnt = new Int32Array(Math.max(n, classes) + 1);
  const byCode = () => {
    cnt.fill(0);
    for (const x of code) cnt[x + 1]++;
    for (let i = 1; i < cnt.length; i++) cnt[i] += cnt[i - 1];
    for (const i of second) order[cnt[code[i]]++] = i;
  };
  byCode();
  for (let step = 1; ; step *= 2) {
    let p = 0;
    for (let i = Math.max(0, n - step); i < n; i++) second[p++] = i;
    for (const i of order) if (i >= step) second[p++] = i - step;
    byCode();
    let r = 0;
    const fresh = new Int32Array(n);
    for (let i = 1; i < n; i++) {
      const x = order[i];
      const y = order[i - 1];
      const a = x + step < n ? code[x + step] : -1;
      const b = y + step < n ? code[y + step] : -1;
      if (code[x] !== code[y] || a !== b) r++;
      fresh[x] = r;
    }
    code = fresh;
    if (r === n - 1) return order;
  }
}

// Return the number of different patterns with at least two colours (a BigInt: it can pass 2^53).
function twoColour(t, c) {
  const m = c.length;
  const key = Float64Array.from(c, (x, i) => (t.charCodeAt(i) - 97) * 2e9 + x);
  const names = new Map();
  for (const x of key.slice().sort()) if (!names.has(x)) names.set(x, names.size);
  const code = Int32Array.from(key, (x) => names.get(x));
  const before = new Int32Array(m + 1);
  for (let i = 0; i < m; i++) before[i + 1] = before[i] + c[i];
  const beads = before[m];
  const order = suffixOrder(code, names.size);
  const rank = new Int32Array(m);
  for (let i = 0; i < m; i++) rank[order[i]] = i;
  const same = new Int32Array(m);
  for (let x = 0, k = 0; x < m; x++) {
    if (!rank[x]) {
      k = 0;
      continue;
    }
    const y = order[rank[x] - 1];
    while (x + k < m && y + k < m && code[x + k] === code[y + k]) k++;
    same[x] = before[x + k] - before[x];
    if (x + k < m && y + k < m && t[x + k] === t[y + k]) same[x] += Math.min(c[x + k], c[y + k]);
    if (k) k--;
  }
  const last = new Int32Array(26).fill(-1);
  const low = new Int32Array(26);
  const done = new Int32Array(26);
  const now = new Float64Array(26);
  const left = new Int32Array(m).fill(-1);
  const right = new Int32Array(m).fill(-1);
  const common = new Int32Array(m);
  for (const x of order) {
    for (let ch = 0; ch < 26; ch++) if (low[ch] > same[x]) low[ch] = same[x];
    if (!x) continue;
    const ch = t.charCodeAt(x - 1) - 97;
    left[x] = last[ch];
    common[x] = low[ch];
    if (last[ch] >= 0) right[last[ch]] = x;
    now[ch] += beads - before[x] - common[x];
    last[ch] = x;
    low[ch] = beads;
  }
  const bySize = Int32Array.from({ length: m - 1 }, (_, i) => i).sort((a, b) => c[a] - c[b]);
  let answer = 0n;
  for (const i of bySize) {
    const ch = t.charCodeAt(i) - 97;
    const x = i + 1;
    if (c[i] > done[ch]) answer += BigInt(now[ch]) * BigInt(c[i] - done[ch]);
    done[ch] = c[i];
    const a = left[x];
    const b = right[x];
    now[ch] += common[x] - (beads - before[x]);
    if (a >= 0) right[a] = b;
    if (b >= 0) {
      const joined = Math.min(common[x], common[b]);
      now[ch] += common[b] - joined;
      left[b] = a;
      common[b] = joined;
    }
  }
  return answer;
}

console.log(String(twoColour(data[1], data.slice(2).map(Number))));
