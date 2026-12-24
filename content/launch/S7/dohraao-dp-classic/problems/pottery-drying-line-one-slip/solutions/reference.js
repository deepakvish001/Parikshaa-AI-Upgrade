const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostPots(h) {
  const n = h.length;
  const clean = new Int32Array(n), used = new Int32Array(n);
  let best = 0;
  for (let i = 0; i < n; i++) {
    clean[i] = 1;
    used[i] = 1;
    for (let j = 0; j < i; j++) {
      if (h[j] < h[i]) {
        if (clean[j] >= clean[i]) clean[i] = clean[j] + 1;
        if (used[j] >= used[i]) used[i] = used[j] + 1;
      } else if (clean[j] >= used[i]) used[i] = clean[j] + 1;
    }
    best = Math.max(best, clean[i], used[i]);
  }
  return best;
}

console.log(mostPots(data.slice(1)));
