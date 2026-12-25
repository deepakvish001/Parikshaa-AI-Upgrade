const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// readings[0] belongs to house 1. Return [first house, out-of-order pairs].
function calmestBlock(n, k, readings) {
  const values = [...new Set(readings)].sort((a, b) => a - b);
  const place = new Map(values.map((v, i) => [v, i + 1]));
  const rank = readings.map((v) => place.get(v));
  const size = values.length;
  const tree = new Int32Array(size + 1);
  const add = (at, value) => {
    for (; at <= size; at += at & -at) tree[at] += value;
  };
  const upto = (at) => {
    let s = 0;
    for (; at > 0; at -= at & -at) s += tree[at];
    return s;
  };
  let pairs = 0;
  let best = -1;
  let start = 1;
  for (let i = 0; i < n; i++) {
    const inside = Math.min(i, k - 1);
    if (i >= k) {
      const old = rank[i - k];
      add(old, -1);
      pairs -= upto(old - 1);
    }
    pairs += inside - upto(rank[i]);
    add(rank[i], 1);
    if (i >= k - 1 && (best < 0 || pairs < best)) {
      best = pairs;
      start = i - k + 2;
    }
  }
  return [start, best];
}

const n = data[0];
console.log(calmestBlock(n, data[1], data.slice(2, 2 + n)).join(" "));
