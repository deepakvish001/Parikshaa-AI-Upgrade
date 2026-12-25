const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// r and d are 0-based. Return the smallest possible largest delay.
function leastDelay(p, r, d) {
  const n = r.length;
  const ends = [...new Set(d)].sort((a, b) => a - b);
  const rank = new Map(ends.map((e, x) => [e, x]));
  const arrivals = r.map((t, i) => [t, rank.get(d[i])]).sort((a, b) => b[0] - a[0]);

  const possible = (delay) => {
    // latest[x]: the latest start of the first batch, when the batches so far with
    // deadline ends[x] or earlier are packed backwards from that deadline
    const latest = ends.map((e) => e + delay);
    const seen = new Array(ends.length).fill(0); // how many regions latest[x] has passed
    const low = []; // no batch may start strictly between low and high
    const high = [];
    for (const [t, first] of arrivals) {
      let least = Infinity;
      for (let x = first; x < ends.length; x++) {
        let c = latest[x] - p;
        let y = seen[x];
        while (y < high.length && c < high[y]) {
          if (c > low[y]) c = low[y];
          y++;
        }
        seen[x] = y;
        latest[x] = c;
        if (c < least) least = c;
      }
      if (least < t) return false;
      if (least < t + p) {
        low.push(least - p);
        high.push(t);
      }
    }
    return true;
  };

  let small = 0;
  let large = Math.max(0, arrivals[0][0] + n * p - ends[0]);
  while (small < large) {
    const middle = Math.floor((small + large) / 2);
    if (possible(middle)) large = middle;
    else small = middle + 1;
  }
  return small;
}

const n = data[0];
const p = data[1];
const r = [];
const d = [];
for (let i = 0; i < n; i++) {
  r.push(data[2 + 2 * i]);
  d.push(data[3 + 2 * i]);
}
console.log(leastDelay(p, r, d));
