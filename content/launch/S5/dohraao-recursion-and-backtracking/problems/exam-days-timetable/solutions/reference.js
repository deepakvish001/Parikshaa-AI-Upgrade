const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let n = 0;
let k = 0;
let options = [];
let dayOf = [];
let adj = [];

function bits(x) {
  let c = 0;
  while (x) {
    c += x & 1;
    x >>= 1;
  }
  return c;
}

// Place the `left` papers still without a day. Returns true when every paper has a day.
function fill(left) {
  if (left === 0) return true;
  // Most constrained first: the unplaced paper with the fewest options (smaller number on a tie).
  let v = -1;
  for (let u = 0; u < n; u++) {
    if (dayOf[u] === 0 && (v === -1 || bits(options[u]) < bits(options[v]))) v = u;
  }
  for (let d = 1; d <= k; d++) {
    const bit = 1 << (d - 1);
    if (!(options[v] & bit)) continue;
    dayOf[v] = d;
    // Forward check: neighbours that are not placed lose day d.
    const changed = [];
    let dead = false;
    for (const u of adj[v]) {
      if (dayOf[u] === 0 && options[u] & bit) {
        options[u] ^= bit;
        changed.push(u);
        if (options[u] === 0) dead = true;
      }
    }
    if (!dead && fill(left - 1)) return true;
    for (const u of changed) options[u] |= bit;
    dayOf[v] = 0;
  }
  return false;
}

function planDays(allowed) {
  options = allowed.slice();
  dayOf = new Array(n).fill(0);
  fill(n);
  return dayOf;
}

let pos = 0;
n = Number(data[pos++]);
k = Number(data[pos++]);
const m = Number(data[pos++]);
const allowed = [];
for (let v = 0; v < n; v++) {
  const c = Number(data[pos++]);
  let mask = 0;
  for (let t = 0; t < c; t++) mask |= 1 << (Number(data[pos++]) - 1);
  allowed.push(mask);
}
adj = Array.from({ length: n }, () => []);
for (let e = 0; e < m; e++) {
  const u = Number(data[pos++]) - 1;
  const v = Number(data[pos++]) - 1;
  adj[u].push(v);
  adj[v].push(u);
}
process.stdout.write(planDays(allowed).join(" ") + "\n");
