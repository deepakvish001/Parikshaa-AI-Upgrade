const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

function smudgedMaps(m, n, grid) {
  const FAR = 1000;
  const number = new Map();
  const tables = [];
  const known = [];
  const idOf = (table) => {
    const key = table.join();
    if (!number.has(key)) {
      number.set(key, tables.length);
      tables.push(table);
      known.push(new Array(1 << m).fill(-1));
    }
    return number.get(key);
  };
  // table[i * m + j] is the walk from row i to row j inside the columns read so far
  const addColumn = (table, mask) => {
    const f = new Array(m * m).fill(FAR);
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < m; j++) {
        if (!((mask >> i) & 1) || !((mask >> j) & 1)) continue;
        const gap = Math.abs(i - j);
        f[i * m + j] = gap < 2 ? gap : table[i * m + j] < FAR ? gap + 2 : FAR;
      }
    }
    for (let z = 0; z < m; z++) {
      for (let i = 0; i < m; i++) {
        for (let j = 0; j < m; j++) {
          f[i * m + j] = Math.min(f[i * m + j], f[i * m + z] + f[z * m + j]);
        }
      }
    }
    return f;
  };

  idOf(new Array(m * m).fill(FAR));
  let ways = [1];
  for (let c = n - 1; c >= 0; c--) {
    let must = 0;
    let may = 0;
    for (let r = 0; r < m; r++) {
      if (grid[r][c] === ".") must |= 1 << r;
      if (grid[r][c] !== "#") may |= 1 << r;
    }
    const after = [];
    for (let s = 0; s < ways.length; s++) {
      if (!ways[s]) continue;
      for (let mask = 0; mask < 1 << m; mask++) {
        if ((mask & must) !== must || (mask & may) !== mask) continue;
        if (known[s][mask] < 0) known[s][mask] = idOf(addColumn(tables[s], mask));
        const to = known[s][mask];
        while (after.length <= to) after.push(0);
        after[to] = (after[to] + ways[s]) % MOD;
      }
    }
    ways = after;
  }

  let good = 0;
  let total = 0;
  for (let s = 0; s < ways.length; s++) {
    const length = tables[s][m - 1];
    if (ways[s] && length < FAR) {
      good = (good + ways[s]) % MOD;
      total = (total + ways[s] * length) % MOD;
    }
  }
  return [good, total];
}

const m = Number(data[0]);
const n = Number(data[1]);
console.log(smudgedMaps(m, n, data.slice(2, 2 + m)).join(" "));
