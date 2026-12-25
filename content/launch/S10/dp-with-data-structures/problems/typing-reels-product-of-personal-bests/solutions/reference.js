const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// s is 0-based. Return the sum of points modulo 1000000007.
function totalPoints(n, s) {
  const mod = 1000000007;
  const speeds = [...new Set(s)].sort((a, b) => a - b);
  const order = new Map(speeds.map((speed, rank) => [speed, rank]));
  let size = 1, depth = 0;
  while (size < speeds.length) {
    size *= 2;
    depth++;
  }
  const total = new Array(2 * size).fill(0);
  const lazy = new Array(2 * size).fill(1);
  const times = (a, b) => ((((a * (b >>> 16)) % mod) * 65536) + a * (b & 65535)) % mod;
  const apply = (node, factor) => {
    total[node] = times(total[node], factor);
    lazy[node] = times(lazy[node], factor);
  };
  for (const speed of s) {
    const leaf = size + order.get(speed);
    let below = 0;
    for (let level = depth - 1; level >= 0; level--) {
      const node = leaf >> (level + 1);
      if (lazy[node] !== 1) {
        apply(2 * node, lazy[node]);
        apply(2 * node + 1, lazy[node]);
        lazy[node] = 1;
      }
      if ((leaf >> level) & 1) below = (below + total[2 * node]) % mod;
      else apply(2 * node + 1, 2);
    }
    total[leaf] = (2 * total[leaf] + times((1 + below) % mod, speed)) % mod;
    for (let node = leaf >> 1; node; node >>= 1)
      total[node] = (total[2 * node] + total[2 * node + 1]) % mod;
  }
  return total[1];
}

const n = data[0];
console.log(totalPoints(n, data.slice(1, n + 1)));
