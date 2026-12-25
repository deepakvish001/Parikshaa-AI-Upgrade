const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Section k is trays l[k] .. r[k], counted from 1. Return one score for each section.
function shineScores(year, l, r) {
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
  const have = new Int32Array(100001), atLeast = new Int32Array(n + 2);
  const out = new Array(q);
  let left = 0, right = -1, h = 0;
  for (const key of keys) {
    const i = key % q;
    const a = l[i] - 1, b = r[i] - 1;
    while (left > a) atLeast[++have[year[--left]]]++;
    while (right < b) atLeast[++have[year[++right]]]++;
    while (left < a) atLeast[have[year[left++]]--]--;
    while (right > b) atLeast[have[year[right--]]--]--;
    while (atLeast[h + 1] >= h + 1) h++;
    while (h > 0 && atLeast[h] < h) h--;
    out[i] = h;
  }
  return out;
}

const n = data[0], q = data[1];
const year = data.slice(2, 2 + n);
const l = [], r = [];
for (let i = 0; i < q; i++) {
  l.push(data[2 + n + 2 * i]);
  r.push(data[3 + n + 2 * i]);
}
console.log(shineScores(year, l, r).join("\n"));
