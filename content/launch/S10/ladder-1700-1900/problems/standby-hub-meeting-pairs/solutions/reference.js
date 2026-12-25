const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function meetingPairs(a, b) {
  let top = 0;
  for (const v of a) top = Math.max(top, v);
  const mu = new Int32Array(top + 1);
  const seen = new Int32Array(top + 1);
  mu[1] = 1;
  const divisors = [];
  const withPeriod = [];
  for (let v = 0; v <= top; v++) {
    divisors.push([]);
    withPeriod.push([]);
  }
  for (let g = 1; g <= top; g++) {
    for (let d = 2 * g; d <= top; d += g) mu[d] -= mu[g];
    for (let d = g; d <= top; d += g) divisors[d].push(g);
  }
  for (let i = 0; i < a.length; i++) withPeriod[a[i]].push(b[i]);
  let total = 0;
  const group = new Int32Array(a.length);
  for (let d = 1; d <= top; d++) {
    let size = 0;
    for (let m = d; m <= top; m += d) for (const first of withPeriod[m]) group[size++] = first;
    if (size < 2) continue;
    for (const g of divisors[d]) {
      const sign = mu[d / g];
      if (sign === 0) continue;
      let pairs = 0;
      for (let i = 0; i < size; i++) pairs += seen[group[i] % g]++;
      for (let i = 0; i < size; i++) seen[group[i] % g] = 0;
      total += sign * pairs;
    }
  }
  return total;
}

const a = [];
const b = [];
for (let i = 0; i < data[0]; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
console.log(String(meetingPairs(a, b)));
