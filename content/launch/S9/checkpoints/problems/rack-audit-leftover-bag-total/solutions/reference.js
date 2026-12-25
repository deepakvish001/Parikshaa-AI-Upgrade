const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of bags left, added over the audits of all stretches.
function totalLeft(a) {
  const n = a.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + ((a[i] + i) % 2 === 0 ? 1 : -1);
  prefix.sort();
  let total = 0;
  for (let i = 0; i <= n; i++) total += prefix[i] * (2 * i - n);
  return total;
}

console.log(String(totalLeft(data.slice(1))));
