const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;

const mul = (x, y) => ((x * (y >>> 16)) % M * 65536 + x * (y & 65535)) % M;

function power(base, e) {
  let result = 1;
  while (e > 0) {
    if (e % 2 === 1) result = mul(result, base);
    base = mul(base, base);
    e = Math.floor(e / 2);
  }
  return result;
}

// a, b, h are indexed from 1, junctions from 0. Return the value of every junction mod 998244353.
function rideMinutes(n, junctions, a, b, h) {
  const inverse = power(100, M - 2);
  const k = junctions.length;
  const number = new Int32Array(n + 1);
  junctions.forEach((station, m) => { number[station] = m + 1; });
  let after = new Array(k + 1).fill(0), here = new Array(k + 1).fill(0);
  after[0] = 1;
  const table = [];
  let i = junctions[0];
  for (let step = 0; step < n; step++) {
    i = i > 1 ? i - 1 : n;
    const go = mul(a[i], inverse);
    for (let c = 0; c <= k; c++) here[c] = mul(after[c], go);
    here[h[i] - 1] = (here[h[i] - 1] + mul(b[i], inverse)) % M;
    here[k] = (here[k] + 1) % M;
    const m = number[i] - 1;
    if (m < 0) {
      const spare = after;
      after = here;
      here = spare;
    } else {
      const row = here.map((v, c) => (c < k ? (M - v) % M : v));
      row[m] = (row[m] + 1) % M;
      table.push(row);
      after.fill(0);
      after[m] = 1;
    }
  }
  for (let c = 0; c < k; c++) {
    let p = c;
    while (table[p][c] === 0) p++;
    [table[c], table[p]] = [table[p], table[c]];
    const scale = power(table[c][c], M - 2);
    table[c] = table[c].map((v) => mul(v, scale));
    for (let r = 0; r < k; r++) {
      const f = table[r][c];
      if (r === c || f === 0) continue;
      for (let x = 0; x <= k; x++) table[r][x] = (table[r][x] - mul(f, table[c][x]) + M) % M;
    }
  }
  return table.map((row) => row[k]);
}

const n = data[0], k = data[1];
const junctions = data.slice(2, 2 + k);
const a = [0], b = [0], h = [0];
for (let i = 0; i < n; i++) {
  a.push(data[2 + k + 3 * i]);
  b.push(data[3 + k + 3 * i]);
  h.push(data[4 + k + 3 * i]);
}
console.log(rideMinutes(n, junctions, a, b, h).join(" "));
