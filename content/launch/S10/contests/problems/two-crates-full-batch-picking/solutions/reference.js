const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a[i], b[i] (BigInt) are the crates of shelf i + 1; k is a BigInt. Return [count, shelf, m].
function winningMoves(n, k, a, b) {
  const shelves = [];
  let total = 0n;
  for (let i = 0; i < n; i++) {
    let big = a[i] > b[i] ? a[i] : b[i];
    let small = a[i] > b[i] ? b[i] : a[i];
    const chain = [];
    while (small) {
      chain.push(big / small);
      [big, small] = [small, big % small];
    }
    let value = 0n;
    let base = 0n;
    for (let j = chain.length - 1; j >= 0; j--) {
      base = value;
      const r = chain[j] % (k + 1n);
      value = r === 0n ? base : r <= base ? r - 1n : r;
    }
    shelves.push([value, base, chain[0]]);
    total ^= value;
  }
  let count = 0;
  let shelf = 0;
  let move = 0n;
  for (let i = 0; i < n && total; i++) {
    const [value, base, q] = shelves[i];
    const want = value ^ total;
    if (want > k) continue;
    const place = want === base ? 0n : want < base ? want + 1n : want;
    if (place >= q) continue;
    const j = q - 1n - ((q - 1n - place) % (k + 1n));
    if (q - j > k) continue;
    if (count === 0) {
      shelf = i + 1;
      move = q - j;
    }
    count++;
  }
  return [count, shelf, move];
}

const n = Number(data[0]);
const k = BigInt(data[1]);
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(BigInt(data[2 + 2 * i]));
  b.push(BigInt(data[3 + 2 * i]));
}
console.log(winningMoves(n, k, a, b).join(" "));
