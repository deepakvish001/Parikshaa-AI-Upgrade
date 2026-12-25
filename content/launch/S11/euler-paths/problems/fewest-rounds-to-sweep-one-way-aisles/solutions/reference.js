const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// aisles[i] = [a, b] is aisle i + 1. Return the rounds as arrays of aisle numbers.
function sweepRounds(n, aisles) {
  const m = aisles.length;
  const ahead = aisles.map((e) => e[1]);
  const out = Array.from({ length: n + 1 }, () => []);
  const waiting = Array.from({ length: n + 1 }, () => []);
  const extra = new Int32Array(n + 1), at = new Int32Array(n + 1);
  const root = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x) => {
    while (root[x] !== x) x = root[x] = root[root[x]];
    return x;
  };
  aisles.forEach(([a, b], i) => {
    out[a].push(i);
    extra[a]++;
    extra[b]--;
    root[find(a)] = find(b);
  });
  for (let door = 1; door <= n; door++) for (let k = 0; k < -extra[door]; k++) waiting[find(door)].push(door);
  for (let door = 1; door <= n; door++)
    for (let k = 0; k < extra[door]; k++) {
      const source = waiting[find(door)].pop();
      out[source].push(ahead.length);
      ahead.push(door);
    }
  const rounds = [];
  for (let start = 1; start <= n; start++) {
    if (at[start] === out[start].length) continue;
    const stack = [[start, -1]];
    let circuit = [];
    while (stack.length) {
      const [door, came] = stack[stack.length - 1];
      if (at[door] < out[door].length) {
        const e = out[door][at[door]++];
        stack.push([ahead[e], e]);
      } else {
        stack.pop();
        if (came >= 0) circuit.push(came);
      }
    }
    circuit.reverse();
    const cut = circuit.findIndex((e) => e >= m);
    circuit = circuit.slice(cut + 1).concat(circuit.slice(0, cut + 1));
    let walk = [];
    for (const e of circuit) {
      if (e < m) walk.push(e + 1);
      else {
        rounds.push(walk);
        walk = [];
      }
    }
    if (walk.length) rounds.push(walk);
  }
  return rounds;
}

const [n, m] = data;
const aisles = [];
for (let i = 0; i < m; i++) aisles.push([data[2 + 2 * i], data[3 + 2 * i]]);
const rounds = sweepRounds(n, aisles);
console.log([rounds.length, ...rounds.map((walk) => [walk.length, ...walk].join(" "))].join("\n"));
