const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestShow(n, T, c, t) {
  const child = new Int32Array(4200200);
  const alive = new Int32Array(2100100);
  let used = 1;
  const change = (value, step) => {
    let node = 0;
    for (let b = 19; b >= 0; b--) {
      const slot = 2 * node + ((value >> b) & 1);
      if (!child[slot]) child[slot] = used++;
      node = child[slot];
      alive[node] += step;
    }
  };
  const pre = new Int32Array(n + 1);
  const spent = new Int32Array(n + 1);
  change(0, 1);
  let left = 0;
  let best = -1;
  for (let end = 1; end <= n; end++) {
    pre[end] = pre[end - 1] ^ c[end - 1];
    spent[end] = spent[end - 1] + t[end - 1];
    while (left < end && spent[end] - spent[left] > T) {
      change(pre[left], -1);
      left++;
    }
    if (left < end) {
      let node = 0;
      let found = 0;
      for (let b = 19; b >= 0; b--) {
        const bit = 1 - ((pre[end] >> b) & 1);
        const nxt = child[2 * node + bit];
        if (nxt && alive[nxt]) {
          found |= 1 << b;
          node = nxt;
        } else {
          node = child[2 * node + 1 - bit];
        }
      }
      if (found > best) best = found;
    }
    change(pre[end], 1);
  }
  return best;
}

const n = data[0];
console.log(bestShow(n, data[1], data.slice(2, 2 + n), data.slice(2 + n)));
