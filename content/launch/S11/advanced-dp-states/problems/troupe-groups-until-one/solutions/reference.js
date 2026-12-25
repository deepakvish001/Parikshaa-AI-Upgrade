const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function expectedEvenings(sizes) {
  const n = sizes.reduce((p, s) => p + s, 0);
  const cnt = new Array(n + 1).fill(0);
  for (const s of sizes) cnt[s]++;
  const memo = new Map();
  const solve = (groups) => {
    if (groups === 1) return 0;
    const key = cnt.join();
    const seen = memo.get(key);
    if (seen !== undefined) return seen;
    let useful = n * n;
    for (let s = 1; s <= n; s++) useful -= cnt[s] * s * s;
    useful /= 2;
    let later = 0;
    for (let x = 1; x <= n; x++) {
      if (!cnt[x]) continue;
      for (let y = x; x + y <= n; y++) {
        const ways = x === y ? (cnt[x] * (cnt[x] - 1)) / 2 : cnt[x] * cnt[y];
        if (!ways) continue;
        cnt[x]--, cnt[y]--, cnt[x + y]++;
        later += ways * x * y * solve(groups - 1);
        cnt[x]++, cnt[y]++, cnt[x + y]--;
      }
    }
    const result = ((n * (n - 1)) / 2 + later) / useful;
    memo.set(key, result);
    return result;
  };
  return solve(sizes.length);
}

console.log(expectedEvenings(data.slice(1)).toFixed(9));
