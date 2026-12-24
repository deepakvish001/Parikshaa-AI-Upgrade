const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// colours[i] is the colour of room i + 1; rules holds [u, v].
function cheapestShifts(colours, rules, a, b) {
  const n = colours.length;
  const after = Array.from({ length: n }, () => []);
  const need = new Int32Array(n);
  for (const [u, v] of rules) { after[u - 1].push(v - 1); need[v - 1]++; }
  const kind = Array.from(colours, (c) => (c === "R" ? 0 : 1));
  const price = [a, b];
  let best = Infinity;
  for (let first = 0; first < 2; first++) {
    const waiting = need.slice();
    const ready = [[], []];
    for (let i = 0; i < n; i++) if (waiting[i] === 0) ready[kind[i]].push(i);
    let colour = first, done = 0, cost = 0;
    while (done < n) {
      const stack = ready[colour];
      if (stack.length) cost += price[colour];
      while (stack.length) {
        const room = stack.pop();
        done++;
        for (const v of after[room]) if (--waiting[v] === 0) ready[kind[v]].push(v);
      }
      colour = 1 - colour;
    }
    if (cost < best) best = cost;
  }
  return best;
}

const n = Number(data[0]), m = Number(data[1]);
const a = Number(data[2]), b = Number(data[3]);
const colours = data[4];
const rules = [];
for (let i = 0; i < m; i++) rules.push([Number(data[5 + 2 * i]), Number(data[6 + 2 * i])]);
console.log(String(cheapestShifts(colours, rules, a, b)));
