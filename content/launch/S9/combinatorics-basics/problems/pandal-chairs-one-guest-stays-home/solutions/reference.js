const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countWithout(a) {
  const M = 1000000007;
  const times = (x, y) => ((x * (y >>> 16)) % M * 65536 + x * (y & 65535)) % M;
  const n = a.length;
  const order = a.map((_, i) => i).sort((i, j) => a[i] - a[j]);
  const after = new Array(n + 1).fill(1);
  for (let p = n - 1; p >= 0; p--) after[p] = times(after[p + 1], Math.max(0, a[order[p]] - p + 1) % M);
  const answer = new Array(n).fill(0);
  let before = 1;
  for (let p = 0; p < n; p++) {
    answer[order[p]] = times(before, after[p + 1]);
    before = times(before, Math.max(0, a[order[p]] - p) % M);
  }
  return answer;
}

console.log(countWithout(data.slice(1)).join(" "));
