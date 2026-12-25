const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// can[i] lists the tailors (1..m) for costume i. Return [sum, last hour].
function totalWaiting(n, m, can) {
  const held = Array.from({ length: m + 1 }, () => []);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const came = new Map();
    const line = [];
    for (const u of can[i]) {
      came.set(u, null);
      line.push(u);
    }
    let best = line[0];
    for (let h = 0; h < line.length; h++) {
      const t = line[h];
      if (held[t].length < held[best].length) best = t;
      if (!held[best].length) break;
      for (const x of held[t])
        for (const u of can[x])
          if (!came.has(u)) {
            came.set(u, [t, x]);
            line.push(u);
          }
    }
    let u = best;
    while (came.get(u) !== null) {
      const [t, x] = came.get(u);
      held[t].splice(held[t].indexOf(x), 1);
      held[u].push(x);
      u = t;
    }
    held[u].push(i);
    total += held[best].length;
  }
  return [total, Math.max(...held.map((h) => h.length))];
}

let at = 2;
const can = [];
for (let i = 0; i < data[0]; i++) {
  const t = data[at];
  can.push(data.slice(at + 1, at + 1 + t));
  at += 1 + t;
}
console.log(totalWaiting(data[0], data[1], can).join(" "));
