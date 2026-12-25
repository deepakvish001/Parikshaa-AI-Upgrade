const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countShapes(p, m) {
  const n = p.length;
  const before = new Int32Array(n).fill(-1);
  const after = new Int32Array(n).fill(-1);
  const last = new Map();
  for (let i = 0; i < n; i++) {
    if (last.has(p[i])) {
      before[i] = last.get(p[i]);
      after[before[i]] = i;
    }
    last.set(p[i], i);
  }
  const mods = [998244353, 1004535809];
  const bases = [135791, 246809];
  const mul = (x, y, M) => {
    const quotient = Math.floor((x * y) / M);
    let r = (Math.imul(x, y) - Math.imul(quotient, M)) | 0;
    if (r < 0) r += M;
    if (r >= M) r -= M;
    return r;
  };
  const powers = [0, 1].map((k) => {
    const row = new Int32Array(n + 1);
    row[0] = 1;
    for (let i = 1; i <= n; i++) row[i] = mul(row[i - 1], bases[k], mods[k]);
    return row;
  });
  const total = [0, 0];
  for (let j = 0; j < m; j++)
    if (before[j] >= 0)
      for (let k = 0; k < 2; k++) total[k] = (total[k] + mul(j - before[j], powers[k][j], mods[k])) % mods[k];
  const seen = new Map();
  let best = 0;
  for (let l = 0; l + m <= n; l++) {
    const key = mul(total[0], powers[0][n - l], mods[0]) + "," + mul(total[1], powers[1][n - l], mods[1]);
    const count = (seen.get(key) || 0) + 1;
    seen.set(key, count);
    best = Math.max(best, count);
    if (l + m === n) break;
    const x = after[l];
    const j = l + m;
    for (let k = 0; k < 2; k++) {
      if (x >= 0 && x < j) total[k] = (total[k] - mul(x - l, powers[k][x], mods[k]) + mods[k]) % mods[k];
      if (before[j] > l) total[k] = (total[k] + mul(j - before[j], powers[k][j], mods[k])) % mods[k];
    }
  }
  return [seen.size, best];
}

console.log(countShapes(data.slice(2), data[1]).join(" "));
