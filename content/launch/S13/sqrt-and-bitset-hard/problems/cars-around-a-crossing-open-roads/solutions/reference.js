const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const LIMIT = 400;

function drop(list, x) {
  list[list.indexOf(x)] = list[list.length - 1];
  list.pop();
}

// roads[i] is road i (index 0 is not used); an event is [1, v, x], [2, u, 0] or [3, i, 0]. Return an array.
function carsAround(n, roads, events) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i < roads.length; i++) {
    near[roads[i][0]].push(roads[i][1]);
    near[roads[i][1]].push(roads[i][0]);
  }
  let busy = 0;
  const code = near.map((list) => (list.length > LIMIT ? busy++ : -1));
  const hubs = near.map((list) => list.filter((w) => code[w] >= 0));
  const ways = new Array(n + 1).fill(null);
  const lineOf = (v) => (ways[v] ??= new Int32Array(busy));
  // the road between a and the quiet crossing b counts now (+1) or no more (-1)
  const meet = (a, b, sign) => {
    if (!hubs[b].length) return;
    const mine = lineOf(a);
    for (const w of hubs[b]) mine[code[w]] += sign;
    if (code[a] < 0) return;
    for (const v of near[b]) if (v !== a) lineOf(v)[code[a]] += sign;
  };
  for (let b = 1; b <= n; b++) {
    if (code[b] >= 0 || !hubs[b].length) continue;
    for (const v of near[b]) {
      const mine = lineOf(v);
      for (const w of hubs[b]) mine[code[w]]++;
    }
  }
  const cars = new Float64Array(n + 1), sent = new Float64Array(busy), held = new Float64Array(busy);
  const closed = new Uint8Array(roads.length);
  const answers = [];
  for (const [what, v, x] of events) {
    if (what === 1) {
      if (code[v] >= 0) sent[code[v]] += x;
      else if (ways[v]) for (let h = 0; h < busy; h++) held[h] += x * ways[v][h];
      for (const w of code[v] < 0 ? near[v] : hubs[v]) cars[w] += x;
      continue;
    }
    if (what === 2) {
      let total = code[v] >= 0 ? held[code[v]] : 0;
      if (ways[v]) for (let h = 0; h < busy; h++) total += sent[h] * ways[v][h];
      for (const w of code[v] < 0 ? near[v] : hubs[v]) total += cars[w];
      answers.push(total);
      continue;
    }
    const both = [roads[v], [roads[v][1], roads[v][0]]];
    if (!closed[v]) {
      for (const [a, b] of both) {
        if (code[b] >= 0) continue;
        meet(a, b, -1);
        if (code[a] < 0) continue;
        const late = sent[code[a]];
        for (const w of hubs[b]) held[code[w]] += late;
        cars[b] += late;
        held[code[a]] -= cars[b];
      }
      for (const [a, b] of both) {
        if (code[a] < 0) drop(near[a], b);
        if (code[b] >= 0) drop(hubs[a], b);
      }
    } else {
      for (const [a, b] of both) {
        if (code[a] < 0) near[a].push(b);
        if (code[b] >= 0) hubs[a].push(b);
      }
      for (const [a, b] of both) {
        if (code[b] >= 0) continue;
        meet(a, b, 1);
        if (code[a] < 0) continue;
        const late = sent[code[a]];
        held[code[a]] += cars[b];
        for (const w of hubs[b]) held[code[w]] -= late;
        cars[b] -= late;
      }
    }
    closed[v] ^= 1;
  }
  return answers;
}

const [n, m, q] = data;
let at = 3;
const roads = [[0, 0]], events = [];
for (let i = 0; i < m; i++) roads.push([data[at++], data[at++]]);
for (let i = 0; i < q; i++) {
  const what = data[at++], v = data[at++];
  events.push([what, v, what === 1 ? data[at++] : 0]);
}
console.log(carsAround(n, roads, events).join("\n"));
