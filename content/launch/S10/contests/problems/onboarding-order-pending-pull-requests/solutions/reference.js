const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest possible sum of merge days.
function minTotalDays(d, g, need, r) {
  const n = d.length;
  const size = 1 << n;
  const one = new Int32Array(size), two = new Int32Array(size);
  for (let t = 0; t < r.length; t++) (need[t] === 1 ? one : two)[r[t]]++;
  for (let bit = 0; bit < n; bit++) {
    for (let s = 0; s < size; s++) {
      if ((s >> bit) & 1) {
        one[s] += one[s ^ (1 << bit)];
        two[s] += two[s ^ (1 << bit)];
      }
    }
  }
  const best = new Array(size).fill(Infinity);
  best[0] = 0;
  for (let done = 0; done + 1 < size; done++) {
    if (best[done] === Infinity) continue;
    const outside = size - 1 - done;
    let pending = one[outside] + two[outside];
    for (let i = 0; i < n; i++) {
      if ((done >> i) & 1) pending += two[outside | (1 << i)] - two[outside];
    }
    for (let i = 0; i < n; i++) {
      if ((done >> i) & 1 || (g[i] & done) !== g[i]) continue;
      const value = best[done] + d[i] * pending;
      const next = done | (1 << i);
      if (value < best[next]) best[next] = value;
    }
  }
  return best[size - 1];
}

const n = data[0];
const rest = data.slice(2 + 2 * n);
console.log(String(minTotalDays(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), rest.filter((_, i) => i % 2 === 0), rest.filter((_, i) => i % 2 === 1))));
