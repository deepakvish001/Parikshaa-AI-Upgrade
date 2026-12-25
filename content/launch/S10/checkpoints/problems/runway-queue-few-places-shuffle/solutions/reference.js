const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// sep is a c x c table, ready and kind are in queue order; kind values are 1..c.
function lastTakeoff(a, b, sep, ready, kind) {
  const n = ready.length, c = sep.length;
  const size = (1 << (a + b)) * 2 * (c + 1);
  const NONE = 2147483647;
  let states = new Int32Array(size).fill(NONE), nxt = new Int32Array(size);
  states[((1 << b) - 1) * (c + 1) + c] = 0;
  for (let turn = 0; turn < n; turn++) {
    const low = turn - b;
    nxt.fill(NONE);
    for (let s = 0; s < size; s++) {
      if (states[s] === NONE) continue;
      const mask = Math.floor(s / (c + 1)), last = s % (c + 1);
      const end = low >= 0 && !(mask & 1) ? 0 : a + b;
      for (let t = 0; t <= end; t++) {
        const i = low + t;
        if ((mask >> t) & 1 || i >= n) continue;
        const y = kind[i] - 1;
        let at = ready[i];
        if (last < c) at = Math.max(at, states[s] + sep[last][y]);
        const key = ((mask | (1 << t)) >> 1) * (c + 1) + y;
        nxt[key] = Math.min(nxt[key], at);
      }
    }
    [states, nxt] = [nxt, states];
  }
  return states.reduce((x, y) => Math.min(x, y), NONE);
}

const [n, c, a, b] = data;
const sep = [];
for (let x = 0; x < c; x++) sep.push(data.slice(4 + c * x, 4 + c * x + c));
const ready = [], kind = [];
for (let i = 0; i < n; i++) {
  ready.push(data[4 + c * c + 2 * i]);
  kind.push(data[5 + c * c + 2 * i]);
}
console.log(lastTakeoff(a, b, sep, ready, kind));
