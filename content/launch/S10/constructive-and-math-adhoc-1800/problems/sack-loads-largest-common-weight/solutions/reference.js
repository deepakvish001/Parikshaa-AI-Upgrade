const [w, k, lo, hi] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [g, weights], or null.
function splitLoad(w, k, lo, hi) {
  let best = 0;
  for (let d = 1; d * d <= w; d++) {
    if (w % d !== 0) continue;
    for (const g of [d, w / d]) {
      const low = Math.ceil(lo / g), high = Math.floor(hi / g);
      if (g > best && low <= high && k * low <= w / g && w / g <= k * high) best = g;
    }
  }
  if (best === 0) return null;
  const share = Math.floor(w / best / k), extra = (w / best) % k;
  const sacks = [];
  for (let i = 0; i < k; i++) sacks.push(best * (share + (i < extra ? 1 : 0)));
  return [best, sacks];
}

const res = splitLoad(w, k, lo, hi);
console.log(res === null ? "-1" : res[0] + "\n" + res[1].join(" "));
