const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalTurns(a) {
  const n = a.length;
  let low = a[0], high = a[0];
  for (const x of a) {
    low = Math.min(low, x);
    high = Math.max(high, x);
  }
  const lengths = Number(BigInt(n) * BigInt(n + 1) * BigInt(n + 2) / 6n);
  let far = 0;
  for (let t = low; t < high; t++) {
    const seen = new Int32Array(2 * n + 1);
    let at = n, below = 0, above = 0, dist = 0;
    seen[at] = 1;
    for (let i = 0; i < n; i++) {
      const here = seen[at];
      if (a[i] > t) {
        dist += below + here - above;
        below += here;
        at++;
        above -= seen[at];
      } else {
        dist += above + here - below;
        above += here;
        at--;
        below -= seen[at];
      }
      seen[at]++;
      far += dist;
    }
  }
  return (((high - low) * lengths - far) / 2) % 1000000007;
}

console.log(String(totalTurns(data.slice(1, 1 + data[0]))));
