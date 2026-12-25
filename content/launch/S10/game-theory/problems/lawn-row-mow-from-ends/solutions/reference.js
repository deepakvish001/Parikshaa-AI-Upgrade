const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i]: minutes for patch i. Return the number of stretches the starter loses.
function lostStretches(a, p, q) {
  const n = a.length;
  const s = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) s[i + 1] = s[i] + a[i];
  const col = [];
  for (let i = 0; i < n + 2; i++) col.push(new Int32Array(n + 1));
  col[n][n] = 1;
  let total = 0;
  let lo = n + 1;
  let hi = n + 1;
  const cnt = new Int32Array(n + 2);
  for (let i = n - 1; i >= 0; i--) {
    while (lo > i + 1 && s[lo - 1] >= s[i] + p) lo--;
    while (hi > i + 1 && s[hi - 1] > s[i] + q) hi--;
    col[i][i] = 1;
    cnt[i] = 0;
    cnt[i + 1] = 1;
    let x = i;
    let y = i;
    for (let j = i + 1; j <= n; j++) {
      while (x < j && s[x] < s[j] - q) x++;
      while (s[y] <= s[j] - p) y++;
      const lost = col[lo][j] > col[hi][j] || cnt[y] > cnt[x] ? 0 : 1;
      total += lost;
      cnt[j + 1] = cnt[j] + lost;
      col[i][j] = col[i + 1][j] + lost;
    }
  }
  return total;
}

console.log(String(lostStretches(data.slice(3), data[1], data[2])));
