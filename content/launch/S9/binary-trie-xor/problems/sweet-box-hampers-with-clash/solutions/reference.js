const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function livelyHampers(n, k, a) {
  const child = new Int32Array(4200200);
  const latest = new Int32Array(2100100);
  let used = 1;
  let best = 0;
  let total = 0;
  for (let r = 1; r <= n; r++) {
    const value = a[r - 1];
    let node = 0;
    let partner = 0;
    for (let b = 20; b >= 0; b--) {
      const bit = (value >> b) & 1;
      if ((k >> b) & 1) {
        node = child[2 * node + 1 - bit];
      } else {
        partner = Math.max(partner, latest[child[2 * node + 1 - bit]]);
        node = child[2 * node + bit];
      }
      if (!node) break;
    }
    if (node) partner = Math.max(partner, latest[node]);
    if (partner > best) best = partner;
    total += best;
    node = 0;
    for (let b = 20; b >= 0; b--) {
      const slot = 2 * node + ((value >> b) & 1);
      if (!child[slot]) child[slot] = used++;
      node = child[slot];
      latest[node] = r;
    }
  }
  return total;
}

console.log(livelyHampers(data[0], data[1], data.slice(2)));
