const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i], t[i], s[i]: patrol, tent and school of scout i. Return the number of pairs.
function watchPairs(n, p, t, s) {
  let total = 0;
  for (let mask = 0; mask < 8; mask++) {
    const groups = new Map();
    let same = 0;
    for (let i = 0; i < n; i++) {
      const key = `${mask & 1 ? p[i] : 0} ${mask & 2 ? t[i] : 0} ${mask & 4 ? s[i] : 0}`;
      const before = groups.get(key) || 0;
      same += before;
      groups.set(key, before + 1);
    }
    const odd = (mask ^ (mask >> 1) ^ (mask >> 2)) & 1;
    total += odd ? -same : same;
  }
  return total;
}

const n = data[0];
const p = [], t = [], s = [];
for (let i = 0; i < n; i++) {
  p.push(data[1 + 3 * i]);
  t.push(data[2 + 3 * i]);
  s.push(data[3 + 3 * i]);
}
console.log(String(watchPairs(n, p, t, s)));
