const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function evenSpells(n, k, L, r) {
  const pre = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = (pre[i] + r[i]) % k;
  const seen = new Int32Array(k);
  let good = 0;
  for (let j = L; j <= n; j++) {
    seen[pre[j - L]]++;
    good += seen[pre[j]];
  }
  return good;
}

const [n, k, L] = data;
console.log(evenSpells(n, k, L, data.slice(3)));
