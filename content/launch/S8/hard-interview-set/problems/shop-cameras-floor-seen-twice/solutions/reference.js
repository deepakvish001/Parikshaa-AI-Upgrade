const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function seenTwice(cameras) {
  const ys = [...new Set(cameras.flatMap((r) => [r[1], r[3]]))].sort((a, b) => a - b);
  const place = new Map(ys.map((v, i) => [v, i]));
  const events = [];
  for (const [x1, y1, x2, y2] of cameras) {
    events.push([x1, place.get(y1), place.get(y2), 1]);
    events.push([x2, place.get(y1), place.get(y2), -1]);
  }
  events.sort((p, q) => p[0] - q[0] || q[3] - p[3]);
  const have = new Int32Array(4 * ys.length);
  const one = new Float64Array(4 * ys.length), two = new Float64Array(4 * ys.length);
  const change = (node, lo, hi, a, b, v) => {
    if (a <= lo && hi <= b) have[node] += v;
    else {
      const mid = (lo + hi) >> 1;
      if (a < mid) change(2 * node, lo, mid, a, b, v);
      if (b > mid) change(2 * node + 1, mid, hi, a, b, v);
    }
    const full = ys[hi] - ys[lo], leaf = hi - lo === 1, left = 2 * node;
    if (have[node] >= 2) one[node] = two[node] = full;
    else if (have[node] === 1) {
      one[node] = full;
      two[node] = leaf ? 0 : one[left] + one[left + 1];
    } else {
      one[node] = leaf ? 0 : one[left] + one[left + 1];
      two[node] = leaf ? 0 : two[left] + two[left + 1];
    }
  };
  let area = 0n, prev = events[0][0];
  for (const [x, a, b, v] of events) {
    area += BigInt(two[1]) * BigInt(x - prev);
    prev = x;
    change(1, 0, ys.length - 1, a, b, v);
  }
  return area;
}

const cameras = [];
for (let i = 0; i < data[0]; i++) cameras.push(data.slice(1 + 4 * i, 5 + 4 * i));
console.log(String(seenTwice(cameras)));
