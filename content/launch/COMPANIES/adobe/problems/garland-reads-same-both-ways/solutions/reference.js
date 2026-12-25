const s = require("fs").readFileSync(0, "utf8").trim();

// Return the fewest beads to pull out, or -1.
function fewestPulls(s) {
  const n = s.length;
  const g = [];
  for (let i = 0; i < n; i++) g.push(new Int32Array(n));
  for (let l = n - 1; l >= 0; l--) {
    g[l][l] = 1;
    for (let r = l + 1; r < n; r++) {
      if (s[l] !== s[r]) continue;
      let best = r - l <= 2 ? 2 : 0;
      for (let i = l + 1; i <= l + 2; i++)
        for (let j = r - 2; j <= r - 1; j++)
          if (i <= j && g[i][j] && g[i][j] + 2 > best) best = g[i][j] + 2;
      g[l][r] = best;
    }
  }
  let kept = 0;
  for (let l = 0; l <= 1; l++)
    for (let r = n - 2; r <= n - 1; r++)
      if (r >= 0 && l <= r && g[l][r] > kept) kept = g[l][r];
  return kept ? n - kept : -1;
}

console.log(fewestPulls(s));
