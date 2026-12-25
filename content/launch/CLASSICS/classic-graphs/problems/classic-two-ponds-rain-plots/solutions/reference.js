const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[r*m + c] is the height of the plot in row r, column c. Return the count.
function bothPonds(n, m, h) {
  const got = new Uint8Array(n * m);
  const todo = new Int32Array(n * m);
  for (let side = 0; side < 2; side++) {
    const bit = 1 << side;
    let size = 0;
    for (let i = 0; i < n + m; i++) {
      let cell;
      if (i < m) cell = side === 0 ? i : (n - 1) * m + i;
      else cell = side === 0 ? (i - m) * m : (i - m) * m + m - 1;
      if (!(got[cell] & bit)) {
        got[cell] |= bit;
        todo[size++] = cell;
      }
    }
    for (let i = 0; i < size; i++) {
      const cell = todo[i];
      const c = cell % m;
      const r = (cell - c) / m;
      const next = [r > 0 ? cell - m : -1, r < n - 1 ? cell + m : -1, c > 0 ? cell - 1 : -1, c < m - 1 ? cell + 1 : -1];
      for (const to of next) {
        if (to >= 0 && !(got[to] & bit) && h[to] >= h[cell]) {
          got[to] |= bit;
          todo[size++] = to;
        }
      }
    }
  }
  let total = 0;
  for (const g of got) if (g === 3) total++;
  return total;
}

const n = data[0];
const m = data[1];
console.log(bothPonds(n, m, data.slice(2)));
