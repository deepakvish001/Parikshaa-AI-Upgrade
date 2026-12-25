const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[j] = [t, i, x]; posts are numbered from 1. Return the answers of the type 2 requests.
function convoyEnds(v, ops) {
  const n = v.length;
  let size = 1;
  while (size < n) size *= 2;
  const total = new Float64Array(2 * size);
  const big = new Float64Array(2 * size);
  for (let i = 0; i < n; i++) total[size + i] = big[size + i] = v[i];
  for (let k = size - 1; k > 0; k--) {
    total[k] = total[2 * k] + total[2 * k + 1];
    big[k] = Math.max(big[2 * k], big[2 * k + 1]);
  }
  const out = [];
  for (const [t, i, x] of ops) {
    let k = size + i - 1;
    if (t === 1) {
      total[k] = big[k] = x;
      for (k >>= 1; k; k >>= 1) {
        total[k] = total[2 * k] + total[2 * k + 1];
        big[k] = Math.max(big[2 * k], big[2 * k + 1]);
      }
      continue;
    }
    let s = 0;
    let m = 0;
    let ans = -1;
    while (true) {
      let top = Math.max(m, big[k]);
      if (s + total[k] - top >= x) {
        while (k < size) {
          k *= 2;
          top = Math.max(m, big[k]);
          if (s + total[k] - top < x) {
            s += total[k];
            m = top;
            k++;
          }
        }
        ans = k - size + 1;
        break;
      }
      s += total[k];
      m = top;
      while (k & 1) k >>= 1;
      if (k === 0) break;
      k++;
    }
    out.push(ans);
  }
  return out;
}

const [n, q] = data;
const v = data.slice(2, 2 + n);
const ops = [];
for (let j = 0; j < q; j++) ops.push(data.slice(2 + n + 3 * j, 5 + n + 3 * j));
console.log(convoyEnds(v, ops).join("\n"));
