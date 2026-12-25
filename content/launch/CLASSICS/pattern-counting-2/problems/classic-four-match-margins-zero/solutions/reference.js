const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of picks with a[i] + b[j] + c[k] + d[l] === 0.
function countChoices(n, a, b, c, d) {
  const left = new Int32Array(n * n);
  const right = new Int32Array(n * n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      left[i * n + j] = a[i] + b[j];
      right[i * n + j] = -c[i] - d[j];
    }
  }
  left.sort();
  right.sort();
  let total = 0;
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) i++;
    else if (left[i] > right[j]) j++;
    else {
      const value = left[i];
      let p = 0;
      let q = 0;
      while (i < left.length && left[i] === value) { i++; p++; }
      while (j < right.length && right[j] === value) { j++; q++; }
      total += p * q;
    }
  }
  return total;
}

const n = data[0];
const rounds = [0, 1, 2, 3].map((r) => data.slice(1 + r * n, 1 + (r + 1) * n));
console.log(String(countChoices(n, ...rounds)));
