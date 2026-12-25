const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[j], b[j] are the coolies of chat j+1. Return the n answers.
function enoughAt(n, k, a, b) {
  const answer = new Array(n).fill(k === 1 ? 0 : -1);
  if (k === 1) return answer;
  const words = (n + 31) >> 5;
  let width = 1;
  while (1 << width <= n) width++;
  const start = (1 << width) - (k - 1);
  const know = new Int32Array(n * words);
  const planes = new Int32Array(words * width);
  const waiting = new Int32Array(words).fill(-1);
  for (let i = 0; i < n; i++) know[i * words + (i >> 5)] |= 1 << (i & 31);
  for (let w = 0; w < words; w++)
    for (let p = 0; p < width; p++)
      if ((start >> p) & 1) planes[w * width + p] = -1;
  for (let j = 0; j < a.length; j++) {
    const u = (a[j] - 1) * words, v = (b[j] - 1) * words;
    for (let w = 0; w < words; w++) {
      const x = know[u + w], y = know[v + w];
      if (x === y) continue;
      const both = x | y;
      know[u + w] = both;
      know[v + w] = both;
      for (let side = 0; side < 2; side++) {
        let carry = both ^ (side === 0 ? x : y);
        for (let p = w * width, end = p + width; carry !== 0 && p < end; p++) {
          const old = planes[p];
          planes[p] = old ^ carry;
          carry &= old;
        }
        let done = carry & waiting[w];
        waiting[w] ^= done;
        while (done !== 0) {
          const low = done & -done;
          answer[w * 32 + 31 - Math.clz32(low)] = j + 1;
          done ^= low;
        }
      }
    }
  }
  return answer;
}

const n = data[0], m = data[1], k = data[2];
const a = [], b = [];
for (let j = 0; j < m; j++) {
  a.push(data[3 + 2 * j]);
  b.push(data[4 + 2 * j]);
}
console.log(enoughAt(n, k, a, b).join(" "));
