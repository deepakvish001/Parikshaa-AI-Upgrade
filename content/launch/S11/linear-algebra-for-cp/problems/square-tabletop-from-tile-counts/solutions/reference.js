const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a holds whole numbers up to 10^15. Return the count modulo 1000000007.
function squareSelections(a) {
  const gcdOf = (x, y) => {
    while (y) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x;
  };
  const base = [];
  const todo = a.slice();
  while (todo.length) {
    const x = todo.pop();
    if (x === 1) continue;
    let split = false;
    for (let i = 0; i < base.length; i++) {
      const b = base[i];
      const g = gcdOf(x, b);
      if (g === 1) continue;
      base[i] = base[base.length - 1];
      base.pop();
      todo.push(g, b / g, x / g);
      split = true;
      break;
    }
    if (!split) base.push(x);
  }
  const columns = base.filter((b) => {
    const r = Math.round(Math.sqrt(b));
    return r * r !== b;
  });
  const words = (columns.length + 31) >> 5;
  const pivots = new Map();
  for (let x of a) {
    const row = new Int32Array(words);
    for (let k = 0; k < columns.length; k++) {
      while (x % columns[k] === 0) {
        x /= columns[k];
        row[k >> 5] ^= 1 << (k & 31);
      }
    }
    for (let k = columns.length - 1; k >= 0; k--) {
      if (!((row[k >> 5] >>> (k & 31)) & 1)) continue;
      const other = pivots.get(k);
      if (!other) {
        pivots.set(k, row);
        break;
      }
      for (let w = 0; w <= k >> 5; w++) row[w] ^= other[w];
    }
  }
  let ways = 1;
  for (let i = pivots.size; i < a.length; i++) ways = (ways * 2) % 1000000007;
  return (ways + 1000000006) % 1000000007;
}

console.log(String(squareSelections(data.slice(1, 1 + data[0]))));
