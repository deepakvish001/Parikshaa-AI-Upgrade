const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules holds [a, b, len, d] with pages counted from 1. Return [t, f].
function firstClash(n, rules) {
  let levels = 1;
  while (1 << levels <= n) levels++;
  const parent = [], weight = [], gap = [];
  for (let k = 0; k < levels; k++) {
    parent.push(Int32Array.from({ length: n }, (_, i) => i));
    weight.push(new Int32Array(n).fill(1));
    gap.push(new Float64Array(n));
  }
  let total = 0;
  const root = (k, x) => {
    const up = parent[k], off = gap[k];
    total = 0;
    while (up[x] !== x) {
      const p = up[x];
      if (up[p] !== p) {
        off[x] += off[p];
        up[x] = up[p];
      }
      total += off[x];
      x = up[x];
    }
    return x;
  };
  let free = n;
  for (let number = 0; number < rules.length; number++) {
    const [a, b, len, d] = rules[number];
    const before = free;
    let k = 0;
    while (2 << k <= len) k++;
    const tail = len - (1 << k);
    const todo = [[k, a - 1, b - 1], [k, a - 1 + tail, b - 1 + tail]];
    while (todo.length) {
      const [level, x, y] = todo.pop();
      let rx = root(level, x);
      const px = total;
      let ry = root(level, y);
      let need = d + px - total;
      if (rx === ry) {
        if (need !== 0) return [number + 1, before];
        continue;
      }
      if (weight[level][rx] < weight[level][ry]) {
        [rx, ry] = [ry, rx];
        need = -need;
      }
      parent[level][ry] = rx;
      gap[level][ry] = need;
      weight[level][rx] += weight[level][ry];
      if (level === 0) {
        free--;
      } else {
        const half = 1 << (level - 1);
        todo.push([level - 1, x, y], [level - 1, x + half, y + half]);
      }
    }
  }
  return [0, free];
}

const [n, q] = data;
const rules = [];
for (let i = 0; i < q; i++) rules.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(firstClash(n, rules).join(" "));
