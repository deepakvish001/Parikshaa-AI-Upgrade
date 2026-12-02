const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
// Every value is below 2^30, so | ^ >> and & on plain numbers are exact (they work on 32-bit integers).
const cnt = new Int32Array(30);
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++], k = data[pos++];
  const a = data.slice(pos, pos + n);
  pos += n;
  cnt.fill(0);   // cnt[b] = how many days of the window a[l..r] have bit b
  let cur = 0, l = 0, best = -1;
  for (let r = 0; r < n; r++) {
    for (let b = 0; b < 30; b++) if ((a[r] >> b) & 1) cnt[b]++;
    cur |= a[r];
    while (l < r) {
      let lost = 0;
      for (let b = 0; b < 30; b++) if (((a[l] >> b) & 1) && cnt[b] === 1) lost |= 1 << b;
      if ((cur ^ lost) < k) break;
      for (let b = 0; b < 30; b++) if ((a[l] >> b) & 1) cnt[b]--;
      cur ^= lost;
      l++;
    }
    if (cur >= k) {
      const length = r - l + 1;
      if (best === -1 || length < best) best = length;
    }
  }
  out.push(best);
}
process.stdout.write(out.join("\n") + "\n");
