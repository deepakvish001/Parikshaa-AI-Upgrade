const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cost[i][j] is the patch price, -1 is a pillar. Return the smallest total.
function cheapestCover(h, w, cost) {
  const big = 1e9;
  let best = new Array(1 << h).fill(big);
  let nxt = new Array(1 << h).fill(big);
  best[0] = 0;
  const put = (m, v) => { if (v < nxt[m]) nxt[m] = v; };
  for (let j = 0; j < w; j++) {
    for (let i = 0; i < h; i++) {
      const bit = 1 << i, price = cost[i][j];
      const right = j + 1 < w && cost[i][j + 1] >= 0;
      const down = i + 1 < h && cost[i + 1][j] >= 0;
      nxt.fill(big);
      for (let mask = 0; mask < (1 << h); mask++) {
        const v = best[mask];
        if (v === big) continue;
        if (mask & bit) { put(mask ^ bit, v); continue; }
        if (price < 0) { put(mask, v); continue; }
        put(mask, v + price);
        if (right) put(mask | bit, v);
        if (down && !(mask & (bit << 1))) put(mask | (bit << 1), v);
      }
      [best, nxt] = [nxt, best];
    }
  }
  return best[0];
}

const [h, w] = data;
const cost = [];
for (let i = 0; i < h; i++) cost.push(data.slice(2 + i * w, 2 + (i + 1) * w));
console.log(cheapestCover(h, w, cost));
