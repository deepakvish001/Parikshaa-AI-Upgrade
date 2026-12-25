const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestFood(cap, w, p, c, q) {
  let best = new Int32Array(cap + 1);
  const at = new Int32Array(cap + 1);
  const key = new Int32Array(cap + 1);
  for (let i = 0; i < w.length; i++) {
    const step = w[i];
    const value = p[i];
    const stock = c[i];
    const pouch = q[i];
    const room = cap - pouch;
    const fresh = best.slice();
    for (let r = 0; r < step && r <= room; r++) {
      let head = 0;
      let tail = 0;
      for (let y = r, j = 0; y <= room; y += step, j++) {
        while (head < tail && at[head] < j - stock) head++;
        if (head < tail) fresh[y + pouch] = Math.max(fresh[y + pouch], key[head] + j * value);
        const now = best[y] - j * value;
        while (tail > head && key[tail - 1] <= now) tail--;
        at[tail] = j;
        key[tail++] = now;
      }
    }
    best = fresh;
  }
  return best[cap];
}

const w = [];
const p = [];
const c = [];
const q = [];
for (let i = 0; i < data[0]; i++) {
  w.push(data[2 + 4 * i]);
  p.push(data[3 + 4 * i]);
  c.push(data[4 + 4 * i]);
  q.push(data[5 + 4 * i]);
}
console.log(bestFood(data[1], w, p, c, q));
