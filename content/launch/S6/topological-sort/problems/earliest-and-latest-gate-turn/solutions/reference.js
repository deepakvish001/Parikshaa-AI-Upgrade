const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function bitsOn(x) {
  x -= (x >>> 1) & 0x55555555;
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
}
// rules holds [u, v]. Return [earliest, latest] for gates 1..n.
function turnRange(n, rules) {
  const words = (n >> 5) + 1;
  const after = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [u, v] of rules) { after[u].push(v); waiting[v]++; }
  const order = [];
  for (let g = 1; g <= n; g++) if (waiting[g] === 0) order.push(g);
  const above = new Int32Array((n + 1) * words);
  const below = new Int32Array((n + 1) * words);
  for (let i = 0; i < order.length; i++) {
    const g = order[i];
    for (const v of after[g]) {
      for (let k = 0; k < words; k++) above[v * words + k] |= above[g * words + k];
      above[v * words + (g >> 5)] |= 1 << (g & 31);
      if (--waiting[v] === 0) order.push(v);
    }
  }
  const result = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const g = order[i];
    for (const v of after[g]) {
      for (let k = 0; k < words; k++) below[g * words + k] |= below[v * words + k];
      below[g * words + (v >> 5)] |= 1 << (v & 31);
    }
    let before = 0, later = 0;
    for (let k = 0; k < words; k++) {
      before += bitsOn(above[g * words + k]);
      later += bitsOn(below[g * words + k]);
    }
    result[g - 1] = [before + 1, n - later];
  }
  return result;
}

const n = data[0], m = data[1];
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(turnRange(n, rules).map((r) => r.join(" ")).join("\n"));
