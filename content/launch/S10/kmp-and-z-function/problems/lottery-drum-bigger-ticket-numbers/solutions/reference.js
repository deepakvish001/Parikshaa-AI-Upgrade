const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return how many different rotations of s are strictly bigger than s.
function biggerRotations(s) {
  const n = s.length;
  const d = s + s;
  const z = new Int32Array(2 * n);
  for (let i = 1, left = 0, right = 0; i < 2 * n; i++) {
    let k = i < right ? Math.min(right - i, z[i - left]) : 0;
    while (i + k < 2 * n && d[k] === d[i + k]) k++;
    z[i] = k;
    if (i + k > right) {
      left = i;
      right = i + k;
    }
  }
  let total = 0;
  for (let i = 1; i < n; i++) {
    const k = z[i];
    if (k >= n) break;
    if (d[i + k] > d[k]) total++;
  }
  return total;
}

console.log(biggerRotations(data[1]));
