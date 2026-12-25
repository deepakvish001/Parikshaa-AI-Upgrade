const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pairs i < j with s[i] != s[j] and w[i] + w[j] a multiple of k.
function cratePairs(k, w, s) {
  const everyone = new Map();
  const own = new Map();
  let total = 0;
  for (let i = 0; i < w.length; i++) {
    const r = w[i] % k;
    const need = (k - r) % k;
    const base = s[i] * 1000000000;
    total += (everyone.get(need) || 0) - (own.get(base + need) || 0);
    everyone.set(r, (everyone.get(r) || 0) + 1);
    own.set(base + r, (own.get(base + r) || 0) + 1);
  }
  return total;
}

const n = data[0];
const k = data[1];
console.log(String(cratePairs(k, data.slice(2, 2 + n), data.slice(2 + n))));
