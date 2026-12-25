const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// s[i] is the strength of crane i + 1, t[j] a minute. Return the q leaders, -1 after the flight.
function leaders(n, q, s, t) {
  const ordered = s.slice().sort((a, b) => a - b);
  const plain = [0], square = [0];
  for (const v of ordered) {
    plain.push(plain[plain.length - 1] + v);
    square.push(square[square.length - 1] + (v * (v + 1)) / 2);
  }
  const minutes = (r) => {
    let low = 0, high = n;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (ordered[mid] <= r) low = mid + 1;
      else high = mid;
    }
    return square[low] + r * (plain[n] - plain[low]) - (n - low) * ((r * (r - 1)) / 2);
  };
  const out = new Array(q).fill(-1);
  const asks = [];
  for (let j = 0; j < q; j++) {
    if (t[j] > square[n]) continue;
    let low = 1, high = ordered[n - 1];
    while (low < high) {
      const mid = (low + high) >> 1;
      if (minutes(mid) >= t[j]) high = mid;
      else low = mid + 1;
    }
    asks.push([low, t[j] - minutes(low - 1), j]);
  }
  asks.sort((a, b) => a[0] - b[0]);
  const num = new Array(n + 1).fill(0), total = new Array(n + 1).fill(0);
  const change = (i, c, v) => {
    for (; i <= n; i += i & -i) {
      num[i] += c;
      total[i] += v;
    }
  };
  for (let i = 0; i < n; i++) change(i + 1, 1, s[i]);
  const weakest = s.map((v, i) => i).sort((a, b) => s[a] - s[b]);
  let removed = 0, top = 1;
  while (top * 2 <= n) top *= 2;
  for (let [r, rest, j] of asks) {
    while (s[weakest[removed]] < r) {
      change(weakest[removed] + 1, -1, -s[weakest[removed]]);
      removed++;
    }
    let pos = 0;
    for (let step = top; step > 0; step >>= 1) {
      if (pos + step > n) continue;
      const here = total[pos + step] - num[pos + step] * (r - 1);
      if (here < rest) {
        pos += step;
        rest -= here;
      }
    }
    out[j] = pos + 1;
  }
  return out;
}

const n = data[0], q = data[1];
console.log(leaders(n, q, data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
