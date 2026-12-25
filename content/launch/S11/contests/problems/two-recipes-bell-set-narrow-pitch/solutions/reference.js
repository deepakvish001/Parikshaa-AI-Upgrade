const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each rule is [i, s, j, t] with bells from 1 and recipes 1 or 2. Return the smallest spread or -1.
function narrowestSet(x, y, rules) {
  const n = x.length;
  const size = 2 * n;
  const value = [];
  for (let i = 0; i < n; i++) value.push(x[i], y[i]);
  const after = Array.from({ length: size }, () => []);
  for (const [i, s, j, t] of rules) {
    const a = 2 * (i - 1) + s - 1;
    const b = 2 * (j - 1) + t - 1;
    after[a].push(b ^ 1);
    after[b].push(a ^ 1);
  }
  const numberOf = new Int32Array(size);
  const lowOf = new Int32Array(size);
  const groupOf = new Int32Array(size);
  const stk = [];
  let ticks = 0;
  let groups = 0;
  let low = 0;
  let high = 0;
  const allowed = (v) => value[v] >= low && value[v] <= high;
  const visit = (v) => {
    numberOf[v] = lowOf[v] = ++ticks;
    stk.push(v);
    const step = (u) => {
      if (!numberOf[u]) {
        visit(u);
        lowOf[v] = Math.min(lowOf[v], lowOf[u]);
      } else if (!groupOf[u]) {
        lowOf[v] = Math.min(lowOf[v], numberOf[u]);
      }
    };
    for (const u of after[v]) step(u);
    if (!allowed(v)) step(v ^ 1);
    if (lowOf[v] === numberOf[v]) {
      groups++;
      let u;
      do {
        u = stk.pop();
        groupOf[u] = groups;
      } while (u !== v);
    }
  };
  const works = (a, b) => {
    low = a;
    high = b;
    for (let v = 0; v < size; v += 2) if (!allowed(v) && !allowed(v + 1)) return false;
    numberOf.fill(0);
    groupOf.fill(0);
    ticks = groups = 0;
    for (let v = 0; v < size; v++) if (!numberOf[v]) visit(v);
    for (let v = 0; v < size; v += 2) if (groupOf[v] === groupOf[v + 1]) return false;
    return true;
  };
  const pitches = [...new Set(value)].sort((a, b) => a - b);
  let best = -1;
  let top = 0;
  for (let bottom = 0; bottom < pitches.length; bottom++) {
    top = Math.max(top, bottom);
    while (top < pitches.length && !works(pitches[bottom], pitches[top])) top++;
    if (top === pitches.length) break;
    const spread = pitches[top] - pitches[bottom];
    if (best < 0 || spread < best) best = spread;
  }
  return best;
}

const n = data[0];
const m = data[1];
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
const rules = [];
for (let r = 0; r < m; r++) rules.push(data.slice(2 + 2 * n + 4 * r, 6 + 2 * n + 4 * r));
console.log(narrowestSet(x, y, rules));
