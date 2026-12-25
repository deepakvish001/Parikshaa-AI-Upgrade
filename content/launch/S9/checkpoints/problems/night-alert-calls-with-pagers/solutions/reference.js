const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the senior of member i, for i = 2..n. Return the smallest minute.
function alertTime(n, p, k) {
  const head = new Int32Array(n + 1);
  const link = new Int32Array(n + 1);
  const latest = new Int32Array(n + 1);
  const times = new Int32Array(n + 1);
  for (let v = 2; v <= n; v++) {
    link[v] = head[p[v]];
    head[p[v]] = v;
  }
  let low = 0;
  let high = n - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    let pagers = 0;
    for (let v = n; v >= 1; v--) {
      let size = 0;
      for (let c = head[v]; c !== 0; c = link[c]) times[size++] = latest[c];
      if (size > 1) times.subarray(0, size).sort();
      let kept = 0;
      for (let i = 0; i < size; i++) if (times[i] > kept) kept++;
      const first = size - kept;
      pagers += first;
      latest[v] = mid;
      for (let j = 0; j < kept; j++) latest[v] = Math.min(latest[v], times[first + j] - j - 1);
    }
    if (pagers <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0];
const k = data[1];
console.log(String(alertTime(n, [0, 0, ...data.slice(2)], k)));
