const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the strengths. Return the number of pairs i < j with j - i = a[i] * a[j].
function echoPairs(n, a) {
  let total = 0;
  for (let i = 0; i < n; i++) {
    const x = a[i];
    const limit = Math.min(x, Math.floor((n - 1) / x));
    for (let v = 1; v <= limit; v++) {
      const right = i + x * v, left = i - x * v;
      if (right < n && a[right] === v) total++;
      if (v < x && left >= 0 && a[left] === v) total++;
    }
  }
  return total;
}

const n = data[0];
console.log(String(echoPairs(n, Int32Array.from(data.slice(1)))));
