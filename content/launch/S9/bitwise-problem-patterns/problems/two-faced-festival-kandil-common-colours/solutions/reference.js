const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// f[i] and b[i] are the two codes of lantern i. Return [glow, turns].
function bestGlow(n, f, b) {
  let glow = 0;
  for (let bit = 29; bit >= 0; bit--) {
    const want = glow | (1 << bit);
    let ok = true;
    for (let i = 0; i < n && ok; i++) ok = (f[i] & want) === want || (b[i] & want) === want;
    if (ok) glow = want;
  }
  let turns = 0;
  for (let i = 0; i < n; i++) if ((f[i] & glow) !== glow) turns++;
  return [glow, turns];
}

const n = data[0];
console.log(bestGlow(n, data.slice(1, n + 1), data.slice(n + 1)).join(" "));
