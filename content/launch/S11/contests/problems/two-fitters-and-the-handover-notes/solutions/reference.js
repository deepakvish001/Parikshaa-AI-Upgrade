const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i], b[i] are the minutes Meera and Kabir need for pump i. Return the earliest end time.
function earliestFinish(a, b, s) {
  const NONE = 1000000000;
  const cap = a.reduce((sum, v) => sum + v + s, 0);
  let meera = new Int32Array(cap + 1).fill(NONE), kabir = new Int32Array(cap + 1).fill(NONE);
  let nm = new Int32Array(cap + 1), nk = new Int32Array(cap + 1);
  meera[a[0]] = 0;
  kabir[0] = b[0];
  for (let i = 1; i < a.length; i++) {
    const x = a[i], y = b[i];
    for (let t = 0; t <= cap; t++) {
      const stay = t >= x ? meera[t - x] : NONE;
      const come = t >= x + s ? kabir[t - x - s] : NONE;
      nm[t] = stay < come ? stay : come;
      const keep = kabir[t] + y, move = meera[t] + y + s;
      nk[t] = keep < move ? keep : move;
    }
    [meera, nm] = [nm, meera];
    [kabir, nk] = [nk, kabir];
  }
  let best = NONE;
  for (let t = 0; t <= cap; t++) best = Math.min(best, Math.max(t, Math.min(meera[t], kabir[t])));
  return best;
}

const [n, s] = data;
const a = [], b = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(earliestFinish(a, b, s));
