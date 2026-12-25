const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[k] is [1, x, w] or [2, a, b]. Return [point, cost] for the events of type 2; cost is a BigInt.
function dropBoxes(events) {
  const room = events.length * 31 + 2;
  const L = new Int32Array(room), R = new Int32Array(room);
  const num = new Float64Array(room);
  const dist = new BigInt64Array(room);
  const HI = 1000000000;
  let used = 1;
  const out = [];
  for (const [t, a, b] of events) {
    if (t === 1) {
      let v = 1, lo = 0, hi = HI;
      const add = BigInt(a) * BigInt(b);
      while (true) {
        num[v] += b;
        dist[v] += add;
        if (lo === hi) break;
        const mid = Math.floor((lo + hi) / 2);
        if (a <= mid) {
          if (!L[v]) L[v] = ++used;
          v = L[v];
          hi = mid;
        } else {
          if (!R[v]) R[v] = ++used;
          v = R[v];
          lo = mid + 1;
        }
      }
      continue;
    }
    let p = a;
    const total = num[1], whole = dist[1];
    if (total) {
      let need = Math.floor((total + 1) / 2);
      let v = 1, lo = 0, hi = HI;
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (num[L[v]] >= need) {
          v = L[v];
          hi = mid;
        } else {
          need -= num[L[v]];
          v = R[v];
          lo = mid + 1;
        }
      }
      p = Math.min(Math.max(lo, a), b);
    }
    let left = 0, leftSum = 0n;
    for (let v = 1, lo = 0, hi = HI; v; ) {
      if (p >= hi) {
        left += num[v];
        leftSum += dist[v];
        break;
      }
      const mid = Math.floor((lo + hi) / 2);
      if (p > mid) {
        left += num[L[v]];
        leftSum += dist[L[v]];
        v = R[v];
        lo = mid + 1;
      } else {
        v = L[v];
        hi = mid;
      }
    }
    const P = BigInt(p);
    out.push([p, P * BigInt(left) - leftSum + (whole - leftSum) - P * BigInt(total - left)]);
  }
  return out;
}

const events = [];
for (let k = 0; k < data[0]; k++) events.push(data.slice(1 + 3 * k, 4 + 3 * k));
console.log(dropBoxes(events).map((r) => `${r[0]} ${r[1]}`).join("\n"));
