const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0], b[0] belong to the first station. Return the smallest total cost.
function ropewayCost(n, a, b) {
  const order = [...Array(n).keys()].sort((i, j) => a[i] - b[i] - (a[j] - b[j]));
  const parent = [...Array(n).keys()];
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  const comp = new Int32Array(n), mate = new Int32Array(n), cost = new Float64Array(n);
  let total = 0, left = n - 1;
  while (left > 0) {
    for (let i = 0; i < n; i++) {
      comp[i] = find(i);
      cost[i] = Infinity;
    }
    for (let side = 0; side < 2; side++) {
      const gain = side ? a : b, own = side ? b : a;
      let v1 = Infinity, v2 = Infinity, i1 = 0, i2 = 0, g1 = -1;
      for (let k = 0; k < n; k++) {
        const i = order[side ? n - 1 - k : k], g = comp[i], x = gain[i];
        if (x < v1) {
          if (g !== g1) [v2, i2] = [v1, i1];
          v1 = x;
          i1 = i;
          g1 = g;
        } else if (x < v2 && g !== g1) {
          v2 = x;
          i2 = i;
        }
        const value = (g !== g1 ? v1 : v2) + own[i];
        if (value < cost[g]) {
          cost[g] = value;
          mate[g] = g !== g1 ? i1 : i2;
        }
      }
    }
    for (let g = 0; g < n; g++) {
      if (comp[g] !== g) continue;
      const x = find(g), y = find(mate[g]);
      if (x !== y) {
        parent[x] = y;
        total += cost[g];
        left--;
      }
    }
  }
  return total;
}

const n = data[0];
console.log(String(ropewayCost(n, data.slice(1, 1 + n), data.slice(1 + n, 1 + 2 * n))));
