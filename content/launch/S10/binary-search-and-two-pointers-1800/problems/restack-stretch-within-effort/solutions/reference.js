const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapStretches(n, e, w) {
  const size = 100000;
  const number = new Int32Array(size + 1);
  const total = new Float64Array(size + 1);
  let effort = 0, good = 0, left = 0;
  for (let right = 0; right < n; right++) {
    const v = w[right];
    let lighterOrSame = 0;
    for (let i = v; i > 0; i &= i - 1) lighterOrSame += number[i];
    effort += v * (right - left - lighterOrSame);
    for (let i = v; i <= size; i += i & -i) { number[i]++; total[i] += v; }
    while (effort > e) {
      const u = w[left];
      for (let i = u; i <= size; i += i & -i) { number[i]--; total[i] -= u; }
      for (let i = u - 1; i > 0; i &= i - 1) effort -= total[i];
      left++;
    }
    good += right - left + 1;
  }
  return good;
}

console.log(String(cheapStretches(data[0], data[1], data.slice(2))));
