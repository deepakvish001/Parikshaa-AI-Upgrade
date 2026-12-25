const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[1..n] is the row (a[0] is not used). Return the swaps as [slot, slot].
function sortStones(n, a) {
  const after = a.slice();
  const before = new Int32Array(n + 1);
  for (let slot = 1; slot <= n; slot++) before[after[slot]] = slot;
  const swaps = [];
  const oddOnly = [];
  const evenOnly = [];
  const seen = new Uint8Array(n + 1);
  const done = new Uint8Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    let odds = 0;
    let size = 0;
    for (let x = start; !seen[x]; x = after[x]) {
      seen[x] = 1;
      odds += x % 2;
      size++;
    }
    if (size > 1 && odds === size) oddOnly.push(start);
    if (size > 1 && odds === 0) evenOnly.push(start);
  }
  for (let i = 0; i < Math.max(oddOnly.length, evenOnly.length); i++) {
    const u = i < oddOnly.length ? oddOnly[i] : evenOnly[i];
    const v = i < oddOnly.length ? (i < evenOnly.length ? evenOnly[i] : 2) : 1;
    const p = before[u];
    const r = before[v];
    swaps.push([p, r]);
    after[p] = v;
    after[r] = u;
    before[v] = p;
    before[u] = r;
  }
  for (let start = 1; start <= n; start++) {
    if (done[start]) continue;
    const cnt = [0, 0];
    for (let x = start; !done[x]; x = after[x]) {
      done[x] = 1;
      cnt[x % 2]++;
    }
    let y = start;
    let size = cnt[0] + cnt[1];
    while (size > 1) {
      const x = before[y];
      if (size === 2 || (x % 2 !== y % 2 && cnt[x % 2] >= 2)) {
        const w = before[x];
        swaps.push([w, x]);
        after[w] = y;
        before[y] = w;
        cnt[x % 2]--;
        size--;
      } else {
        y = x;
      }
    }
  }
  return swaps;
}

const swaps = sortStones(data[0], [0, ...data.slice(1)]);
console.log([swaps.length, ...swaps.map((s) => s.join(" "))].join("\n"));
