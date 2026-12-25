const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function plotCounts(n, parent) {
  const mix = (x, salt) => {
    x = Math.imul(x ^ salt, 0x2c1b3c6d);
    x ^= x >>> 15;
    x = Math.imul(x, 0x297a2d39);
    return x ^ (x >>> 13);
  };
  const size = new Int32Array(n + 1).fill(1);
  for (let v = n; v > 1; v--) size[parent[v]] += size[v];
  const good = [];
  const one = new Int32Array(n + 1), two = new Int32Array(n + 1);
  for (let s = n; s >= 1; s--) {
    if (n % s) continue;
    const gates = [];
    for (let v = 1; v <= n; v++) if (size[v] % s === 0) gates.push(v);
    if (gates.length !== n / s) continue;
    one.fill(1);
    two.fill(1);
    for (let v = n; v > 1; v--)
      if (size[v] % s) {
        const p = parent[v];
        one[p] = (one[p] + mix(one[v], 0x5bd1e995)) | 0;
        two[p] = (two[p] + mix(two[v], 0x1b873593)) | 0;
      }
    if (gates.every((v) => one[v] === one[1] && two[v] === two[1])) good.push(n / s);
  }
  return good;
}

const n = data[0];
const parent = [0, 0, ...data.slice(1)];
const good = plotCounts(n, parent);
console.log(good.length + "\n" + good.join(" "));
