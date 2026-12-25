const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [p, q]: the best total a / total b in lowest terms.
function bestRate(k, c, s, a, b) {
  const n = s.length;
  let p = 0;
  let q = 1;
  const value = new Float64Array(n);
  const order = new Int32Array(n);
  const used = new Int32Array(n + 1);
  while (true) {
    for (let i = 0; i < n; i++) {
      value[i] = a[i] * q - b[i] * p;
      order[i] = i;
    }
    order.sort((x, y) => value[y] - value[x]);
    used.fill(0);
    let cases = 0;
    let hours = 0;
    let left = k;
    for (let j = 0; j < n && left > 0; j++) {
      const i = order[j];
      if (used[s[i]] < c) {
        used[s[i]]++;
        cases += a[i];
        hours += b[i];
        left--;
      }
    }
    if (cases * q - hours * p <= 0) return [p, q];
    let x = cases;
    let y = hours;
    while (y !== 0) [x, y] = [y, x % y];
    p = cases / x;
    q = hours / x;
  }
}

const [n, k, c] = data;
const s = [];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  s.push(data[3 + 3 * i]);
  a.push(data[4 + 3 * i]);
  b.push(data[5 + 3 * i]);
}
console.log(bestRate(k, c, s, a, b).join(" "));
