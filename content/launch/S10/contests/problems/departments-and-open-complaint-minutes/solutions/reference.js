const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i]: minutes of department i + 1. complaints: bit masks. Return the smallest total.
function minOpenMinutes(d, complaints) {
  const k = d.length, m = complaints.length;
  const size = 1 << k;
  const inside = new Int32Array(size);
  for (const need of complaints) inside[need]++;
  for (let bit = 0; bit < k; bit++)
    for (let s = 0; s < size; s++)
      if ((s >> bit) & 1) inside[s] += inside[s ^ (1 << bit)];
  const full = size - 1;
  const best = new Float64Array(size).fill(Infinity);
  best[0] = 0;
  for (let done = 0; done < full; done++) {
    const value = best[done];
    const closed = m - inside[done];
    const rest = full ^ done;
    for (let left = rest; left; left &= left - 1) {
      const bit = left & -left, x = 31 - Math.clz32(bit);
      const total = value + d[x] * (closed - inside[rest ^ bit]);
      if (total < best[done | bit]) best[done | bit] = total;
    }
  }
  return best[full];
}

const k = data[0], m = data[1];
const d = data.slice(2, 2 + k);
const complaints = [];
let at = 2 + k;
for (let i = 0; i < m; i++) {
  const c = data[at];
  let need = 0;
  for (let j = 1; j <= c; j++) need |= 1 << (data[at + j] - 1);
  complaints.push(need);
  at += c + 1;
}
console.log(String(minOpenMinutes(d, complaints)));
