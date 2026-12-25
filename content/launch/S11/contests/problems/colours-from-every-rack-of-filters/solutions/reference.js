const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalColours(a) {
  const MOD = 1000000007;
  const vec = new Int32Array(30);
  const where = new Int32Array(30);
  const order = new Int32Array(30);
  let total = 0;
  for (let r = 1; r <= a.length; r++) {
    let x = a[r - 1], at = r;
    while (x !== 0) {
      const bit = 31 - Math.clz32(x);
      if (vec[bit] === 0) {
        vec[bit] = x;
        where[bit] = at;
        break;
      }
      if (where[bit] < at) {
        const v = vec[bit]; vec[bit] = x; x = v;
        const w = where[bit]; where[bit] = at; at = w;
      }
      x ^= vec[bit];
    }
    let size = 0;
    for (let b = 0; b < 30; b++) {
      const t = where[b];
      if (t === 0) continue;
      let k = size++;
      while (k > 0 && order[k - 1] < t) {
        order[k] = order[k - 1];
        k--;
      }
      order[k] = t;
    }
    let part = 0, previous = r, ways = 1;
    for (let k = 0; k < size; k++) {
      part += (previous - order[k]) * ways;
      previous = order[k];
      ways *= 2;
    }
    part += previous * ways;
    total = (total + part) % MOD;
  }
  return total;
}

console.log(String(totalColours(data.slice(1))));
