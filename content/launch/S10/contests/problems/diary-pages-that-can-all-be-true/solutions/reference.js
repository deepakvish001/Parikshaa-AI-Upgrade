const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pages holds pairs [m, r]. Return the number of believable runs.
function countRuns(n, pages) {
  const top = 1000001;
  const low = new Int32Array(top), held = new Int32Array(top), value = new Int32Array(top);
  for (let p = 2; p * p < top; p++)
    if (!low[p])
      for (let x = p * p; x < top; x += p) if (!low[x]) low[x] = p;
  const powers = pages.map(([m]) => {
    const found = [];
    let x = m;
    while (x > 1) {
      const p = low[x] || x;
      let q = 1;
      while (x % p === 0) {
        x /= p;
        q *= p;
        found.push(q);
      }
    }
    return found;
  });
  let total = 0, left = 0;
  for (let right = 0; right < n; right++) {
    const r = pages[right][1];
    for (const q of powers[right]) {
      while (held[q] && value[q] !== r % q) {
        for (const old of powers[left]) held[old]--;
        left++;
      }
    }
    for (const q of powers[right]) {
      held[q]++;
      value[q] = r % q;
    }
    total += right - left + 1;
  }
  return total;
}

const n = data[0];
const pages = Array.from({ length: n }, (_, i) => [data[1 + 2 * i], data[2 + 2 * i]]);
console.log(String(countRuns(n, pages)));
