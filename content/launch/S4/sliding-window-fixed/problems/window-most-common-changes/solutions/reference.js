const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const f = new Map();                 // colour -> tiles of that colour inside the window
const cnt = new Int32Array(k + 2);   // cnt[c] = how many colours have exactly c tiles inside
let maxf = 0, best = k;
for (let i = 0; i < n; i++) {
  const x = data[2 + i];
  let c = f.get(x) || 0;
  cnt[c]--;
  f.set(x, c + 1);
  cnt[c + 1]++;
  if (c + 1 > maxf) maxf = c + 1;
  if (i >= k) {
    const y = data[2 + i - k];
    c = f.get(y);
    cnt[c]--;
    if (c === maxf && cnt[c] === 0) maxf--;
    f.set(y, c - 1);
    cnt[c - 1]++;
  }
  if (i >= k - 1 && k - maxf < best) best = k - maxf;
}
process.stdout.write(String(best) + "\n");
