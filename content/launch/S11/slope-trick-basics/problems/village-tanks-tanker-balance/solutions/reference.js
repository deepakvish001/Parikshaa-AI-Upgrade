const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function tankerCost(lo, hi, g) {
  const n = lo.length;
  let low = 0;
  let high = 0;
  for (let i = 0; i < n; i++) {
    low += lo[i];
    high += hi[i];
  }
  if (low > 0 || high < 0) return -1;
  const push = (h, key, w) => {
    let at = h.length;
    h.push(null);
    while (at > 0 && h[(at - 1) >> 1].key > key) {
      h[at] = h[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    h[at] = { key, w };
  };
  const dropTop = (h) => {
    const last = h.pop();
    if (h.length === 0) return;
    let p = 0;
    while (2 * p + 1 < h.length) {
      let c = 2 * p + 1;
      if (c + 1 < h.length && h[c + 1].key < h[c].key) c++;
      if (h[c].key >= last.key) break;
      h[p] = h[c];
      p = c;
    }
    h[p] = last;
  };
  const huge = 1e12;
  const left = [{ key: 0, w: huge }];
  const right = [{ key: 0, w: huge }];
  let al = 0;
  let ar = 0;
  let best = 0;
  for (let i = 0; i < n - 1; i++) {
    al += lo[i];
    ar += hi[i];
    let road = g[i];
    push(left, al, road);
    while (road > 0) {
      const top = left[0];
      const x = al - top.key;
      const take = Math.min(top.w, road);
      best += take * x;
      road -= take;
      top.w -= take;
      if (top.w === 0) dropTop(left);
      push(right, x - ar, take);
    }
    road = g[i];
    push(right, -ar, road);
    while (road > 0) {
      const top = right[0];
      const x = top.key + ar;
      const take = Math.min(top.w, road);
      best -= take * x;
      road -= take;
      top.w -= take;
      if (top.w === 0) dropTop(right);
      push(left, al - x, take);
    }
  }
  al += lo[n - 1];
  ar += hi[n - 1];
  for (const e of left) if (al - e.key > 0) best += e.w * (al - e.key);
  for (const e of right) if (e.key + ar < 0) best -= e.w * (e.key + ar);
  return best;
}

const n = data[0];
console.log(tankerCost(data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1), data.slice(2 * n + 1)));
