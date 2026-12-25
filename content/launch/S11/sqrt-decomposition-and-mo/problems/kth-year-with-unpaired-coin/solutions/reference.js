const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Question j is trays l[j] .. r[j] (from 1) and the number k[j]. Return one answer for each.
function unpairedYears(year, l, r, k) {
  const S = 316;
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
  const odd = new Uint8Array(100001);
  const count = new Int32Array(Math.floor(100000 / S) + 1);
  const flip = (y) => {
    odd[y] ^= 1;
    count[(y / S) | 0] += odd[y] ? 1 : -1;
  };
  const out = new Array(q);
  let left = 0, right = -1;
  for (const key of keys) {
    const i = key % q;
    const a = l[i] - 1, b = r[i] - 1;
    while (left > a) flip(year[--left]);
    while (right < b) flip(year[++right]);
    while (left < a) flip(year[left++]);
    while (right > b) flip(year[right--]);
    let need = k[i], found = -1;
    for (let block = 0; block < count.length; block++) {
      if (count[block] >= need) {
        let y = block * S - 1;
        while (need) need -= odd[++y];
        found = y;
        break;
      }
      need -= count[block];
    }
    out[i] = found;
  }
  return out;
}

const n = data[0], q = data[1];
const year = data.slice(2, 2 + n);
const l = [], r = [], k = [];
for (let i = 0; i < q; i++) {
  l.push(data[2 + n + 3 * i]);
  r.push(data[3 + n + 3 * i]);
  k.push(data[4 + n + 3 * i]);
}
console.log(unpairedYears(year, l, r, k).join("\n"));
