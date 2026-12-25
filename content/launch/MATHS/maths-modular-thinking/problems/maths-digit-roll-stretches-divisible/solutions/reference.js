const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countStretches(s, k) {
  const n = s.length;
  let m = k, twos = 0, fives = 0;
  while (m % 2 === 0) { m /= 2; twos++; }
  while (m % 5 === 0) { m /= 5; fives++; }
  const tail = k / m;
  const c = Math.max(twos, fives);
  const longFrom = Math.max(c, 1);
  const suf = new Array(n + 1).fill(0);
  let power = 1 % m;
  for (let i = n - 1; i >= 0; i--) {
    suf[i] = (Number(s[i]) * power + suf[i + 1]) % m;
    power = (power * 10) % m;
  }
  const seen = new Map();
  let total = 0;
  for (let r = 1; r <= n; r++) {
    if (r >= longFrom) {
      const key = suf[r - longFrom];
      seen.set(key, (seen.get(key) || 0) + 1);
    }
    let value = 0, place = 1;
    for (let length = 1; length <= c && length <= r; length++) {
      value = (value + Number(s[r - length]) * place) % k;
      place = (place * 10) % k;
      if (length < longFrom && value === 0) total++;
    }
    if (r >= longFrom && value % tail === 0) total += seen.get(suf[r]) || 0;
  }
  return total;
}

console.log(String(countStretches(data[0], Number(data[1]))));
