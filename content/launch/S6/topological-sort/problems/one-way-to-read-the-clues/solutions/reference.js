const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [0] if impossible, [1, order] if unique, [2, step] if many.
function readingOrder(n, rules) {
  const after = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [u, v] of rules) { after[u].push(v); waiting[v]++; }
  const ready = [], order = [];
  for (let x = 1; x <= n; x++) if (waiting[x] === 0) ready.push(x);
  let step = 0;
  while (ready.length) {
    if (ready.length > 1 && step === 0) step = order.length + 1;
    const note = ready.pop();
    order.push(note);
    for (const v of after[note]) if (--waiting[v] === 0) ready.push(v);
  }
  if (order.length < n) return [0];
  return step ? [2, step] : [1, order];
}

const n = data[0], m = data[1];
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + 2 * i], data[3 + 2 * i]]);
const [kind, extra] = readingOrder(n, rules);
if (kind === 0) console.log("IMPOSSIBLE");
else if (kind === 2) console.log("MANY " + extra);
else console.log("UNIQUE\n" + extra.join(" "));
