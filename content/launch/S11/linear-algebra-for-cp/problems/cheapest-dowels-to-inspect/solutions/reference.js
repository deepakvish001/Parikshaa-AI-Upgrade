const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// checks[k][i] is "1" when check k names dowel i. Return [dowels cut, total price].
function cheapestInspection(n, checks, cost) {
  const words = (n + 31) >> 5;
  const basis = new Array(n).fill(null);
  const add = (v) => {
    for (let b = n - 1; b >= 0; b--) {
      if (!((v[b >> 5] >>> (b & 31)) & 1)) continue;
      if (basis[b] === null) {
        basis[b] = v;
        return true;
      }
      for (let w = 0; w <= b >> 5; w++) v[w] ^= basis[b][w];
    }
    return false;
  };
  for (const s of checks) {
    const v = new Int32Array(words);
    for (let i = 0; i < n; i++) if (s[i] === "1") v[i >> 5] |= 1 << (i & 31);
    add(v);
  }
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => cost[a] - cost[b]);
  let used = 0;
  let total = 0;
  for (const i of order) {
    const v = new Int32Array(words);
    v[i >> 5] |= 1 << (i & 31);
    if (add(v)) {
      used++;
      total += cost[i];
    }
  }
  return [used, total];
}

const n = Number(data[0]);
const m = Number(data[1]);
const cost = data.slice(2, 2 + n).map(Number);
console.log(cheapestInspection(n, data.slice(2 + n, 2 + n + m), cost).join(" "));
