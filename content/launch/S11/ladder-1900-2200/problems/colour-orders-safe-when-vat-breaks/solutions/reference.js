const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// vats are masks below 2^k. Return the number of safe orders.
function safeOrders(k, vats) {
  const size = 1 << k;
  const once = new Int32Array(size), twice = new Int32Array(size);
  for (const v of vats) {
    twice[v] |= once[v];
    once[v] |= v;
  }
  for (let j = 0; j < k; j++)
    for (let s = 0; s < size; s++) {
      if (!((s >> j) & 1)) continue;
      const t = s ^ (1 << j);
      twice[s] |= twice[t] | (once[s] & once[t]);
      once[s] |= once[t];
    }
  let total = 0;
  for (let order = 1; order < size; order++) if (twice[order] === order) total++;
  return total;
}

console.log(safeOrders(data[0], data.slice(2)));
