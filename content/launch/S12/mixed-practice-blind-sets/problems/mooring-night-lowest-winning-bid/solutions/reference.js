const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] and v[i] belong to boat i, 0-indexed. Return an array of the borders.
function lowestBids(n, d, v) {
  const cap = d.map((x) => Math.min(x, n));
  const freeNight = new Int32Array(n + 1), count = new Int32Array(n + 1), low = new Array(n + 1).fill(Infinity);
  const taken = new Uint8Array(n);
  for (let t = 0; t <= n; t++) freeNight[t] = t;
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => v[y] - v[x]);
  for (const i of order) {
    let night = cap[i];
    while (freeNight[night] !== night) {
      freeNight[night] = freeNight[freeNight[night]];
      night = freeNight[night];
    }
    if (night) {
      freeNight[night] = night - 1;
      taken[i] = 1;
      count[cap[i]]++;
      low[cap[i]] = v[i];
    }
  }
  const cheapest = new Array(n + 1).fill(0), firstFull = new Int32Array(n + 1), reach = new Array(n + 1).fill(0);
  const full = new Uint8Array(n + 1);
  let seen = 0, small = Infinity;
  for (let t = 1; t <= n; t++) {
    seen += count[t];
    small = Math.min(small, low[t]);
    full[t] = seen === t ? 1 : 0;
    cheapest[t] = small;
  }
  let nearest = 0;
  for (let t = n; t > 0; t--) {
    if (full[t]) nearest = t;
    firstFull[t] = nearest;
  }
  for (let i = 0; i < n; i++) if (!taken[i]) reach[firstFull[cap[i]]] = Math.max(reach[firstFull[cap[i]]], v[i]);
  for (let t = n - 1; t > 0; t--) reach[t] = Math.max(reach[t], reach[t + 1]);
  return cap.map((c, i) => (taken[i] ? reach[c] : cheapest[firstFull[c]]));
}

const n = data[0];
console.log(lowestBids(n, data.slice(1, n + 1), data.slice(n + 1)).join(" "));
