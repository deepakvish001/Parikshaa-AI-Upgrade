const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fareRange(k, j, w) {
  const a = Float64Array.from(w).sort();
  const n = a.length;
  const t = n / k;
  let low = 0;
  let high = 0;
  for (let i = 1; i <= t; i++) {
    low += a[i * j - 1];
    high += a[n - i * (k - j + 1)];
  }
  return [low, high];
}

console.log(fareRange(d[1], d[2], d.slice(3)).join(" "));
