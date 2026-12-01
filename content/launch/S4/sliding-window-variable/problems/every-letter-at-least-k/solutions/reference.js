const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), k = Number(data[1]);
const s = data[2];
const a = new Int32Array(n);
const seen = new Array(26).fill(false);
let letters = 0;   // how many different letters the whole string has
for (let i = 0; i < n; i++) {
  a[i] = s.charCodeAt(i) - 97;
  if (!seen[a[i]]) { seen[a[i]] = true; letters++; }
}
let best = 0;
// pass t: windows with at most t different letters; a good piece has exactly t, all >= k times
for (let t = 1; t <= letters; t++) {
  const cnt = new Int32Array(26);
  let uniq = 0, good = 0, l = 0;
  for (let r = 0; r < n; r++) {
    const x = a[r];
    if (++cnt[x] === 1) uniq++;
    if (cnt[x] === k) good++;
    while (uniq > t) {
      const y = a[l];
      if (cnt[y] === k) good--;
      if (--cnt[y] === 0) uniq--;
      l++;
    }
    if (uniq === t && good === t && r - l + 1 > best) best = r - l + 1;
  }
}
console.log(best);
