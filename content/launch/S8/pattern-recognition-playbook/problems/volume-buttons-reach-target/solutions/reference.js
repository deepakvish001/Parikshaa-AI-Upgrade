const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest presses from level s to level t, or -1.
function fewestPresses(M, s, t, a, b, broken) {
  const steps = new Int32Array(M + 1).fill(-1);
  const bad = new Set(broken);
  steps[s] = 0;
  const order = [s];
  for (let head = 0; head < order.length; head++) {
    const v = order[head];
    if (v === t) break;
    for (const w of [Math.min(M, v + a), Math.max(0, v - b), Math.floor(v / 2)]) {
      if (steps[w] === -1 && !bad.has(w)) {
        steps[w] = steps[v] + 1;
        order.push(w);
      }
    }
  }
  return steps[t];
}

const [M, s, t, a, b, c, ...broken] = data;
console.log(String(fewestPresses(M, s, t, a, b, broken)));
