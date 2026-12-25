const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function zValues(w) {
  const len = w.length;
  const z = new Int32Array(len);
  let left = 0;
  let right = 0;
  for (let i = 1; i < len; i++) {
    let k = 0;
    if (i < right) k = Math.min(right - i, z[i - left]);
    while (i + k < len && w[k] === w[i + k]) k++;
    z[i] = k;
    if (i + k > right) {
      left = i;
      right = i + k;
    }
  }
  return z;
}

// Return the number of starts where the piece equals p after at most one neighbour swap.
function countPlaces(s, p) {
  const n = s.length;
  const m = p.length;
  const flip = (w) => w.split("").reverse().join("");
  const front = zValues(p + "#" + s);
  const back = zValues(flip(p) + "#" + flip(s));
  let total = 0;
  for (let i = 0; i + m <= n; i++) {
    const a = front[m + 1 + i];
    const b = back[m + 1 + n - m - i];
    let good = a === m;
    if (!good && a + 1 < m && b >= m - a - 2) good = s[i + a] === p[a + 1] && s[i + a + 1] === p[a];
    if (good) total++;
  }
  return total;
}

console.log(countPlaces(data[0], data[1]));
