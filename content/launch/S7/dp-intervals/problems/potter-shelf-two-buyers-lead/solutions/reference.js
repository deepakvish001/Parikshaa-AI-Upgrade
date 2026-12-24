const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function potLead(v) {
  const n = v.length;
  const best = v.slice();
  for (let i = n - 2; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) {
      best[j] = Math.max(v[i] - best[j], v[j] - best[j - 1]);
    }
  }
  return best[n - 1];
}

console.log(potLead(data.slice(1)));
