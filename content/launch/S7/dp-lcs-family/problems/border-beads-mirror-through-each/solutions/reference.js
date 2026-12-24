const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function throughEach(s) {
  const n = s.length;
  const inside = Array.from({ length: n + 1 }, () => new Int32Array(n + 1));
  const outside = Array.from({ length: n + 1 }, () => new Int32Array(n + 1));
  for (let i = n - 1; i >= 0; i--) {
    inside[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      if (s[i] === s[j]) inside[i][j] = (j > i + 1 ? inside[i + 1][j - 1] : 0) + 2;
      else inside[i][j] = Math.max(inside[i + 1][j], inside[i][j - 1]);
    }
  }
  for (let i = 1; i < n; i++) {
    for (let j = n - 2; j >= i; j--) {
      if (s[i - 1] === s[j + 1]) outside[i][j] = outside[i - 1][j + 1] + 1;
      else outside[i][j] = Math.max(outside[i - 1][j], outside[i][j + 1]);
    }
  }
  const best = new Array(n);
  for (let p = 0; p < n; p++) best[p] = 2 * outside[p][p] + 1;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (s[i] !== s[j]) continue;
      const total = 2 * outside[i][j] + 2 + (j > i + 1 ? inside[i + 1][j - 1] : 0);
      best[i] = Math.max(best[i], total);
      best[j] = Math.max(best[j], total);
    }
  }
  return best;
}

console.log(throughEach(data[0]).join(" "));
