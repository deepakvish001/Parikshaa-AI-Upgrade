const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each lane is [u, v, h]. Return the smallest strength or -1.
function leastStrength(n, k, lanes) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, h] of lanes) {
    near[u].push([v, h]);
    near[v].push([u, h]);
  }
  const values = Int32Array.from([0, ...lanes.map((lane) => lane[2])]).sort();
  const reaches = (x) => {
    const done = new Uint8Array(2 * n + 2);
    let now = [2];
    for (let used = 0; used <= k && now.length; used++) {
      const later = [];
      while (now.length) {
        const s = now.pop();
        if (done[s]) continue;
        done[s] = 1;
        const gate = s >> 1, helped = s & 1;
        if (gate === n) return true;
        for (const [to, h] of near[gate]) {
          if (h <= x) now.push(2 * to);
          else if (!helped) later.push(2 * to + 1);
        }
      }
      now = later;
    }
    return false;
  };
  let lo = 0, hi = values.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (reaches(values[mid])) hi = mid;
    else lo = mid + 1;
  }
  return lo < values.length ? values[lo] : -1;
}

const [n, m, k] = data;
const lanes = [];
for (let j = 0; j < m; j++) lanes.push(data.slice(3 + 3 * j, 6 + 3 * j));
console.log(leastStrength(n, k, lanes));
