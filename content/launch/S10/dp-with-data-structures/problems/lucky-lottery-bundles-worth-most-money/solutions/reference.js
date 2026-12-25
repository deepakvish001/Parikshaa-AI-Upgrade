const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x and v are 0-based. Return the largest money from lucky bundles.
function bestSale(n, k, x, v) {
  const limit = 21 * (n + 2);
  const child = [new Int32Array(limit), new Int32Array(limit)];
  const top = new Array(limit).fill(-Infinity);
  let size = 2;
  function insertKey(key, value) {
    let node = 1;
    top[node] = Math.max(top[node], value);
    for (let bit = 19; bit >= 0; bit--) {
      const side = (key >> bit) & 1;
      if (child[side][node] === 0) child[side][node] = size++;
      node = child[side][node];
      top[node] = Math.max(top[node], value);
    }
  }
  insertKey(0, 0);
  let prefix = 0, money = 0, best = 0;
  for (let i = 0; i < n; i++) {
    prefix ^= x[i];
    money += v[i];
    let node = 1, found = -Infinity;
    for (let bit = 19; bit >= 0 && node !== 0; bit--) {
      const side = (prefix >> bit) & 1;
      if ((k >> bit) & 1) {
        node = child[side ^ 1][node];
      } else {
        const other = child[side ^ 1][node];
        if (other !== 0) found = Math.max(found, top[other]);
        node = child[side][node];
      }
    }
    if (node !== 0) found = Math.max(found, top[node]);
    if (money + found > best) best = money + found;
    insertKey(prefix, best - money);
  }
  return best;
}

const n = data[0];
const x = data.slice(2, n + 2);
const v = data.slice(n + 2, 2 * n + 2);
console.log(String(bestSale(n, data[1], x, v)));
