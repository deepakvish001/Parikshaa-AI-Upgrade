const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [p, q] with the time p / q of the k-th overtake, or null.
function kthOvertake(a, b, k) {
  const SCALE = 2 ** 28;
  const n = a.length;
  const lines = a.map((x, i) => [x, b[i]]);
  lines.sort((u, v) => u[0] - v[0] || u[1] - v[1]);
  let same = 0;
  let run = 1;
  for (let i = 1; i < n; i++) {
    run = lines[i][0] === lines[i - 1][0] && lines[i][1] === lines[i - 1][1] ? run + 1 : 1;
    same += run - 1;
  }
  const whole = new Float64Array(n);
  const part = new Float64Array(n);
  let order = new Int32Array(n);
  let spare = new Int32Array(n);
  const met = (m) => {
    const hours = Math.floor(m / SCALE);
    const rest = m - hours * SCALE;
    for (let i = 0; i < n; i++) {
      const extra = lines[i][1] * rest;
      whole[i] = lines[i][0] + lines[i][1] * hours + Math.floor(extra / SCALE);
      part[i] = extra % SCALE;
      order[i] = i;
    }
    let total = 0;
    for (let width = 1; width < n; width *= 2) {
      for (let l = 0; l < n; l += 2 * width) {
        const mid = Math.min(l + width, n);
        const r = Math.min(l + 2 * width, n);
        let i = l;
        let j = mid;
        let o = l;
        while (i < mid && j < r) {
          const x = order[i];
          const y = order[j];
          if (whole[x] < whole[y] || (whole[x] === whole[y] && part[x] < part[y])) spare[o++] = order[i++];
          else {
            total += mid - i;
            spare[o++] = order[j++];
          }
        }
        while (i < mid) spare[o++] = order[i++];
        while (j < r) spare[o++] = order[j++];
      }
      const keep = order;
      order = spare;
      spare = keep;
    }
    return total - same;
  };
  let low = 1;
  let high = 1000000 * SCALE;
  if (met(high) < k) return null;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (met(mid) >= k) high = mid;
    else low = mid + 1;
  }
  const rest = low % SCALE;
  let q = 1;
  while ((rest * q) % SCALE >= q) q++;
  return [Math.floor(low / SCALE) * q + Math.floor((rest * q) / SCALE), q];
}

const n = data[0];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
const found = kthOvertake(a, b, data[1]);
console.log(found === null ? "-1" : found.join(" "));
