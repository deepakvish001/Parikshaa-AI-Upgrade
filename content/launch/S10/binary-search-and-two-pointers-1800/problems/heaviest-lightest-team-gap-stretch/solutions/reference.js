const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestFair(n, t, d, w) {
  const size = 1 << 17;
  const number = new Int32Array(size + 1);
  const total = new Float64Array(size + 1);
  const change = (v, sign) => {
    for (let i = v; i <= size; i += i & -i) {
      number[i] += sign;
      total[i] += sign * v;
    }
  };
  const smallest = (c) => {
    let at = 0, got = 0;
    for (let step = size; step > 0; step >>= 1) {
      const nxt = at + step;
      if (nxt <= size && number[nxt] < c) {
        at = nxt;
        c -= number[nxt];
        got += total[nxt];
      }
    }
    return got + c * (at + 1);
  };
  let left = 0, best = 0, inside = 0;
  for (let right = 0; right < n; right++) {
    change(w[right], 1);
    inside += w[right];
    let length = right - left + 1;
    while (length > t) {
      if (inside - smallest(length - t) - smallest(t) <= d) break;
      change(w[left], -1);
      inside -= w[left];
      left++;
      length--;
    }
    if (length >= t && length > best) best = length;
  }
  return best;
}

console.log(longestFair(data[0], data[1], data[2], data.slice(3)));
