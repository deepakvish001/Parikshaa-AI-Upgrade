const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const P = 998244353;

// Return the number of lists with exactly d extra brews, modulo P.
function extraBrews(k, c, n, d) {
  // state: places h[0] < ... < h[c-1]; a cheapest set has at least i + 1 kinds among the first h[i]
  const first = Array.from({ length: c }, (_, i) => i + 1);
  const number = new Map([[first.join(","), 0]]);
  const states = [first];
  const moves = [];
  for (let s = 0; s < states.length; s++) {
    const h = states[s];
    const last = h[c - 1];
    const out = [];
    for (let j = 1; j <= k; j++) {
      const to = h.slice();
      if (j > last) {
        for (let t = 1; t < c; t++) to[t] = h[t] + 1;
      } else {
        for (let t = 0; h[t] < j; t++) to[t + 1] = h[t] + 1;
      }
      to[0] = 1;
      const name = to.join(",");
      if (!number.has(name)) {
        number.set(name, states.length);
        states.push(to);
      }
      const id = number.get(name);
      const extra = j > c && j <= last ? 1 : 0;
      const prev = out[out.length - 1];
      if (prev && prev[0] === id && prev[1] === extra) prev[2]++;
      else out.push([id, extra, 1]);
    }
    moves.push(out);
  }
  const width = d + 1;
  let now = new Float64Array(states.length * width);
  now[0] = 1;
  for (let guest = 0; guest < n; guest++) {
    const after = new Float64Array(states.length * width);
    for (let s = 0; s < states.length; s++) {
      for (const [id, extra, times] of moves[s]) {
        const from = s * width;
        const to = id * width + extra;
        const end = Math.min(d - extra, guest);
        for (let e = 0; e <= end; e++) after[to + e] += now[from + e] * times;
      }
    }
    for (let x = 0; x < after.length; x++) after[x] %= P;
    now = after;
  }
  let answer = 0;
  for (let s = 0; s < states.length; s++) answer += now[s * width + d];
  return answer % P;
}

const [k, c, n, d] = data;
console.log(extraBrews(k, c, n, d));
