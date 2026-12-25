const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Batches are 0-based in a, r, b; changes holds 1-based numbers. Return the q answers.
function ovenTimes(n, a, r, b, changes) {
  const late = (i) => (a[i] > b[i] ? 1 : 0);
  const key = (i) => (a[i] > b[i] ? -(b[i] + r[i]) : a[i] + r[i]);
  const order = Array.from({ length: n }, (_, i) => i);
  order.sort((x, y) => late(x) - late(y) || key(x) - key(y));
  const place = new Int32Array(n);
  order.forEach((i, p) => (place[i] = p));
  let size = 1;
  while (size < n) size *= 2;
  const roll = new Float64Array(2 * size);
  const dry = new Float64Array(2 * size);
  const fin = new Float64Array(2 * size);
  const answers = [];
  for (const c of changes) {
    const i = c - 1;
    let x = size + place[i];
    if (fin[x] > 0) {
      roll[x] = dry[x] = fin[x] = 0;
    } else {
      roll[x] = a[i];
      dry[x] = b[i];
      fin[x] = a[i] + r[i] + b[i];
    }
    for (x >>= 1; x > 0; x >>= 1) {
      const left = 2 * x;
      const right = left + 1;
      roll[x] = roll[left] + roll[right];
      dry[x] = dry[left] + dry[right];
      fin[x] = Math.max(fin[left] + dry[right], roll[left] + fin[right]);
    }
    answers.push(fin[1]);
  }
  return answers;
}

const [n, q] = data;
const a = [];
const r = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 3 * i]);
  r.push(data[3 + 3 * i]);
  b.push(data[4 + 3 * i]);
}
const from = 2 + 3 * n;
console.log(ovenTimes(n, a, r, b, data.slice(from, from + q)).join("\n"));
