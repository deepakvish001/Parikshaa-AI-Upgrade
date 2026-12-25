const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w holds n weights. Return [length, start], start counted from 1.
function longestEven(n, d, w) {
  const better = (sign, p, q) => {
    if (p < 0) return q;
    if (q < 0) return p;
    return sign * w[p] >= sign * w[q] ? p : q;
  };
  const build = (sign) => {
    const table = [Int32Array.from({ length: n }, (_, i) => i)];
    for (let j = 1; (1 << j) <= n; j++) {
      const half = 1 << (j - 1), prev = table[j - 1];
      const row = new Int32Array(n - 2 * half + 1);
      for (let i = 0; i < row.length; i++) row[i] = better(sign, prev[i], prev[i + half]);
      table.push(row);
    }
    return table;
  };
  const tables = [build(1), build(-1)];
  const ask = (t, sign, from, to) => {
    if (from > to) return -1;
    const j = 31 - Math.clz32(to - from + 1);
    return better(sign, tables[t][j][from], tables[t][j][to - (1 << j) + 1]);
  };
  let left = 0, best = 0, start = 0;
  for (let right = 0; right < n; right++) {
    while (right - left >= 2) {
      const end = [0, 0], second = [0, 0];
      for (let t = 0; t < 2; t++) {
        const sign = t ? -1 : 1;
        const p = ask(t, sign, left, right);
        const q = better(sign, ask(t, sign, left, p - 1), ask(t, sign, p + 1, right));
        end[t] = w[p];
        second[t] = w[q];
      }
      if (second[0] - end[1] <= d || end[0] - second[1] <= d) break;
      left++;
    }
    if (right - left + 1 > best) {
      best = right - left + 1;
      start = left + 1;
    }
  }
  return [best, start];
}

const [n, d] = data;
console.log(longestEven(n, d, data.slice(2)).join(" "));
