const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function zArray(s) {
  const n = s.length;
  const z = new Int32Array(n);
  for (let i = 1, left = 0, right = 0; i < n; i++) {
    let k = i < right ? Math.min(right - i, z[i - left]) : 0;
    while (i + k < n && s[k] === s[i + k]) k++;
    z[i] = k;
    if (i + k > right) {
      left = i;
      right = i + k;
    }
  }
  return z;
}

// Return [number of windows carrying p, 1-based start of the first; 0 if none].
function findHeadline(p, t) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
