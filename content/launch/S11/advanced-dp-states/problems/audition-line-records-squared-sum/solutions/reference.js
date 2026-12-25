const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the voice level. Return the sum of r*r over all 2^n choices, mod 1000000007.
function sumSquaredRecords(n, a) {
  const MOD = 1000000007;
  const sorted = [...new Set(a)].sort((x, y) => x - y);
  const rank = new Map(sorted.map((v, i) => [v, i]));
  let levels = 0;
  while ((1 << levels) < sorted.length) levels++;
  const size = 1 << levels;
  const count = new Array(2 * size).fill(0), total = new Array(2 * size).fill(0);
  const square = new Array(2 * size).fill(0), mul = new Array(2 * size).fill(1);
  const prod = (x, y) => ((x * (y >>> 16)) % MOD * 65536 + x * (y & 65535)) % MOD;
  const times = (v, f) => {
    count[v] = prod(count[v], f);
    total[v] = prod(total[v], f);
    square[v] = prod(square[v], f);
    mul[v] = prod(mul[v], f);
  };
  for (const voice of a) {
    const leaf = rank.get(voice) + size;
    let c = 1, s = 0, q = 0;
    for (let shift = levels; shift > 0; shift--) {
      const node = leaf >> shift;
      if (mul[node] !== 1) {
        times(2 * node, mul[node]);
        times(2 * node + 1, mul[node]);
        mul[node] = 1;
      }
      const child = leaf >> (shift - 1);
      if (child & 1) {
        c += count[child - 1];
        s += total[child - 1];
        q += square[child - 1];
      } else {
        times(child + 1, 2);
      }
    }
    count[leaf] = (2 * count[leaf] + c) % MOD;
    total[leaf] = (2 * total[leaf] + s + c) % MOD;
    square[leaf] = (2 * square[leaf] + q + 2 * s + c) % MOD;
    for (let node = leaf >> 1; node > 0; node >>= 1) {
      count[node] = (count[2 * node] + count[2 * node + 1]) % MOD;
      total[node] = (total[2 * node] + total[2 * node + 1]) % MOD;
      square[node] = (square[2 * node] + square[2 * node + 1]) % MOD;
    }
  }
  return square[1];
}

console.log(sumSquaredRecords(data[0], data.slice(1)));
