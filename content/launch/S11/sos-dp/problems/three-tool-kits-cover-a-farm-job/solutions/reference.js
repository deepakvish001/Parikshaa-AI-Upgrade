const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countTrios(m, a, r) {
  const size = 1 << m;
  const inside = new Int32Array(size);
  for (const x of a) inside[x]++;
  for (let b = 0; b < m; b++)
    for (let v = 0; v < size; v++)
      if ((v >> b) & 1) inside[v] += inside[v ^ (1 << b)];
  const ways = new Float64Array(size);
  for (let t = 0; t < size; t++) {
    const c = inside[(size - 1) ^ t];
    let odd = 0;
    for (let x = t; x; x &= x - 1) odd ^= 1;
    const w = (c * (c - 1) * (c - 2)) / 6;
    ways[t] = odd ? -w : w;
  }
  for (let b = 0; b < m; b++)
    for (let v = 0; v < size; v++)
      if ((v >> b) & 1) ways[v] += ways[v ^ (1 << b)];
  return r.map((v) => ways[v]);
}

const [n, q, m] = data;
console.log(countTrios(m, data.slice(3, 3 + n), data.slice(3 + n)).join(" "));
