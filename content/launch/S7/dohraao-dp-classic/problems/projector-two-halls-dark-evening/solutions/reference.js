const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostEarned(k, x, y) {
  const one = new Array(k + 1).fill(-Infinity), two = new Array(k + 1).fill(-Infinity);
  one[0] = x[0];
  two[0] = y[0];
  for (let i = 1; i < x.length; i++) {
    for (let u = k; u > 0; u--) {
      const p = one[u], q = two[u];
      one[u] = Math.max(p + x[i], two[u - 1]);
      two[u] = Math.max(q + y[i], one[u - 1]);
    }
    one[0] += x[i];
    two[0] += y[i];
  }
  return Math.max(...one, ...two);
}

const n = data[0], k = data[1];
console.log(mostEarned(k, data.slice(2, n + 2), data.slice(n + 2)));
