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
  const m = p.length;
  const n = t.length;
  const reverse = (w) => w.split("").reverse().join("");
  const front = zArray(p + "#" + t);
  const back = zArray(reverse(p) + "#" + reverse(t));
  let total = 0;
  let first = 0;
  for (let i = 0; i + m <= n; i++) {
    const a = front[m + 1 + i];
    let good = a >= m;
    if (!good && a + 1 < m && t[i + a] === p[a + 1] && t[i + a + 1] === p[a]) {
      good = back[m + 1 + n - i - m] >= m - a - 2;
    }
    if (good) {
      total++;
      if (!first) first = i + 1;
    }
  }
  return [total, first];
}

console.log(findHeadline(data[0], data[1]).join(" "));
