const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstMissing(entries, k) {
  const a = entries.slice();
  const n = a.length;
  for (let i = 0; i < n; i++) {
    while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] !== a[i]) {
      const j = a[i] - 1;
      const t = a[j];
      a[j] = a[i];
      a[i] = t;
    }
  }
  const out = [];
  for (let i = 0; i < n; i++) {
    if (a[i] !== i + 1 && out.length < k) out.push(i + 1);
  }
  const large = new Uint8Array(k + 1);
  for (const v of a) {
    if (v > n && v <= n + k) large[v - n] = 1;
  }
  for (let step = 1; out.length < k; step++) {
    if (!large[step]) out.push(n + step);
  }
  return out;
}

console.log(firstMissing(data.slice(2), data[1]).join(" "));
