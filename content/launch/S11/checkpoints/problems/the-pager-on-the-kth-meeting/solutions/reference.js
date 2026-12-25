const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x[i] is the start position, v[i] the speed, length the track length. Return the second, or -1.
function kthBeep(n, length, k, x, v) {
  let slow = v[0], fast = v[0];
  for (const s of v) {
    slow = Math.min(slow, s);
    fast = Math.max(fast, s);
  }
  if (slow === fast) return -1;
  const keys = Float64Array.from(v, (s, i) => (s - slow) * 1000000 + x[i]).sort();
  const speed = keys.map((key) => Math.floor(key / 1000000));
  const start = keys.map((key) => key % 1000000);
  const tree = new Int32Array(length + 1);
  const add = (at) => {
    for (at++; at <= length; at += at & -at) tree[at]++;
  };
  const upTo = (at) => {
    let total = 0;
    for (at++; at > 0; at -= at & -at) total += tree[at];
    return total;
  };
  let fixed = 0;
  for (let j = 0; j < n; j++) {
    fixed += j - upTo(start[j]);
    add(start[j]);
  }
  const beeps = (t) => {
    tree.fill(0);
    let total = fixed, laps = 0;
    for (let j = 0; j < n; j++) {
      const place = start[j] + speed[j] * t;
      const r = place % length;
      const q = (place - r) / length;
      total += j * q - laps - (j - upTo(r));
      add(r);
      laps += q;
    }
    return total;
  };
  let low = 0, high = Math.floor((k * length) / (fast - slow)) + 1;
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    if (beeps(mid) >= k) high = mid;
    else low = mid;
  }
  return high;
}

const [n, length, k] = data;
console.log(String(kthBeep(n, length, k, data.slice(3, 3 + n), data.slice(3 + n))));
