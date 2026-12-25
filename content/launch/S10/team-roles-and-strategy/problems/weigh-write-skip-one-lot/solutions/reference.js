const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i], b[i]: weighing and writing minutes of lot i+1. Return [minute, dropped lot].
function skipOne(a, b) {
  const n = a.length;
  const value = new Int32Array(n);
  const after = new Int32Array(n + 1);
  let done = 0, rest = 0;
  for (const x of b) rest += x;
  for (let k = 0; k < n; k++) {
    done += a[k];
    value[k] = done + rest;
    rest -= b[k];
  }
  after[n] = -1000000000;
  for (let k = n - 1; k >= 0; k--) after[k] = Math.max(after[k + 1], value[k]);
  let before = -1000000000, best = Infinity, lot = 0;
  for (let j = 0; j < n; j++) {
    const end = Math.max(0, before - b[j], after[j + 1] - a[j]);
    if (end < best) { best = end; lot = j + 1; }
    before = Math.max(before, value[j]);
  }
  return [best, lot];
}

const n = data[0];
console.log(skipOne(data.slice(1, n + 1), data.slice(n + 1)).join(" "));
