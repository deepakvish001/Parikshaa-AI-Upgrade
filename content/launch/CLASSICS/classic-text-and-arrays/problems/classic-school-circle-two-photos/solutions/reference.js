const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return true if b is a rotation of a.
function sameCircle(a, b) {
  const n = a.length;
  if (b.length !== n) return false;
  const pi = new Int32Array(n);
  for (let i = 1, k = 0; i < n; i++) {
    while (k && b[i] !== b[k]) k = pi[k - 1];
    if (b[i] === b[k]) k++;
    pi[i] = k;
  }
  let matched = 0;
  for (let i = 0; i < 2 * n; i++) {
    const ch = a[i % n];
    while (matched && ch !== b[matched]) matched = pi[matched - 1];
    if (ch === b[matched]) matched++;
    if (matched === n) return true;
  }
  return false;
}

console.log(sameCircle(data[0], data[1]) ? "YES" : "NO");
