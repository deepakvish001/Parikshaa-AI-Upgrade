const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function stencilPlaces(s, holes) {
  const n = s.length;
  const m = holes.length;
  const where = [];
  for (let c = 0; c < 26; c++) where.push(new Int32Array((n >> 5) + (m >> 5) + 3));
  for (let i = 0; i < n; i++) where[s.charCodeAt(i) - 97][i >> 5] |= 1 << (i & 31);
  const places = n - m + 1;
  const words = (places + 31) >> 5;
  const exact = new Int32Array(words).fill(-1);
  exact[words - 1] = -1 >>> (32 * words - places);
  const near = exact.slice();
  for (let j = 0; j < m; j++) {
    const q = j >> 5;
    const r = j & 31;
    const rows = Array.from(holes[j], (c) => where[c.charCodeAt(0) - 97]);
    for (let w = 0; w < words; w++) {
      let low = 0;
      let high = 0;
      for (let k = 0; k < rows.length; k++) {
        low |= rows[k][w + q];
        high |= rows[k][w + q + 1];
      }
      const fits = r === 0 ? low : (low >>> r) | (high << (32 - r));
      near[w] = (near[w] & fits) | exact[w];
      exact[w] &= fits;
    }
  }
  let good = 0;
  let first = 0;
  for (let w = 0; w < words; w++) {
    let x = near[w];
    if (x !== 0 && first === 0) first = w * 32 + 32 - Math.clz32(x & -x);
    while (x !== 0) {
      x &= x - 1;
      good++;
    }
  }
  return [good, first];
}

console.log(stencilPlaces(data[0], data.slice(2, 2 + Number(data[1]))).join(" "));
