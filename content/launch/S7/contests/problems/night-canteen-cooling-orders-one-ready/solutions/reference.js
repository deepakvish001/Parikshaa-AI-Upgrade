const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Order i is worth v[i], loses d[i] each minute and needs t[i] stove minutes; T minutes of stove.
function mostMoney(v, d, t, T) {
  const order = v.map((_, i) => i).sort((a, b) => t[a] * d[b] - t[b] * d[a]);
  const plain = new Float64Array(T + 1).fill(-Infinity);
  const boxed = new Float64Array(T + 1).fill(-Infinity);
  plain[0] = 0;
  let top = 0;
  for (const i of order) {
    const need = t[i];
    for (let j = T; j >= 0; j--) {
      if (plain[j] + v[i] > boxed[j]) boxed[j] = plain[j] + v[i];
      if (j >= need) {
        const gain = v[i] - d[i] * j;
        if (boxed[j - need] + gain > boxed[j]) boxed[j] = boxed[j - need] + gain;
        if (plain[j - need] + gain > plain[j]) plain[j] = plain[j - need] + gain;
      }
    }
    for (let j = 0; j <= T; j++) top = Math.max(top, plain[j], boxed[j]);
  }
  return top;
}

const n = data[0];
const T = data[1];
const v = [];
const d = [];
const t = [];
for (let i = 0; i < n; i++) {
  v.push(data[2 + 3 * i]);
  d.push(data[3 + 3 * i]);
  t.push(data[4 + 3 * i]);
}
console.log(String(mostMoney(v, d, t, T)));
