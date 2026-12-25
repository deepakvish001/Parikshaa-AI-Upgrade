const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Question j is trays l[j] .. r[j] (from 1) and the gap d[j]. Return one answer for each.
function trioCounts(year, l, r, d) {
  const n = year.length, q = l.length;
  const width = Math.floor(n / (Math.floor(Math.sqrt(q)) + 1)) + 1;
  const keys = new Float64Array(q);
  for (let i = 0; i < q; i++) {
    const block = Math.floor((l[i] - 1) / width);
    let end = r[i] - 1;
    if (block % 2) end = n - 1 - end;
    keys[i] = (block * n + end) * q + i;
  }
  keys.sort();
  const W = 3126;
  const have = new Int32Array(100001);
  const seen = new Int32Array(W);
  const add = (y) => {
    if (have[y]++ === 0) seen[y >> 5] |= 1 << (y & 31);
  };
  const drop = (y) => {
    if (--have[y] === 0) seen[y >> 5] &= ~(1 << (y & 31));
  };
  const shifted = (i, by) => {
    const at = i + (by >> 5), bit = by & 31;
    if (at >= W) return 0;
    let word = seen[at] >>> bit;
    if (bit !== 0 && at + 1 < W) word |= seen[at + 1] << (32 - bit);
    return word;
  };
  const out = new Array(q);
  let left = 0, right = -1;
  for (const key of keys) {
    const i = key % q;
    const a = l[i] - 1, b = r[i] - 1;
    while (left > a) add(year[--left]);
    while (right < b) add(year[++right]);
    while (left < a) drop(year[left++]);
    while (right > b) drop(year[right--]);
    const gap = d[i];
    let found = 0;
    for (let w = 0; w < W; w++) {
      if (seen[w] === 0) continue;
      let v = seen[w] & shifted(w, gap);
      if (v === 0) continue;
      v &= shifted(w, 2 * gap);
      v -= (v >>> 1) & 0x55555555;
      v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
      found += Math.imul((v + (v >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
    }
    out[i] = found;
  }
  return out;
}

const n = data[0], q = data[1];
const year = data.slice(2, 2 + n);
const l = [], r = [], d = [];
for (let i = 0, at = 2 + n; i < q; i++, at += 3) {
  l.push(data[at]);
  r.push(data[at + 1]);
  d.push(data[at + 2]);
}
console.log(trioCounts(year, l, r, d).join("\n"));
