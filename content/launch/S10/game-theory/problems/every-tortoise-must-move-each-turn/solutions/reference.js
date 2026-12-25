const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges: [u, v]. rounds: bed lists. Return [winner, turns] for every round.
function judgeRounds(n, edges, rounds) {
  const out = Array.from({ length: n + 1 }, () => []);
  const into = new Int32Array(n + 1);
  for (const [u, v] of edges) {
    out[u].push(v);
    into[v]++;
  }
  const order = [];
  for (let x = 1; x <= n; x++) if (!into[x]) order.push(x);
  for (let i = 0; i < order.length; i++) for (const v of out[order[i]]) if (--into[v] === 0) order.push(v);
  const rem = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    let lowEven = -1;
    let high = -1;
    for (const v of out[order[i]]) {
      if (rem[v] % 2 === 0 && (lowEven < 0 || rem[v] < lowEven)) lowEven = rem[v];
      if (rem[v] > high) high = rem[v];
    }
    rem[order[i]] = lowEven >= 0 ? 1 + lowEven : high >= 0 ? 1 + high : 0;
  }
  return rounds.map((beds) => {
    let turns = rem[beds[0]];
    for (const b of beds) if (rem[b] < turns) turns = rem[b];
    return [turns % 2 ? "Asha" : "Bharat", turns];
  });
}

const [n, m, q] = data;
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[3 + 2 * i], data[4 + 2 * i]]);
let at = 3 + 2 * m;
const rounds = [];
for (let j = 0; j < q; j++) {
  rounds.push(data.slice(at + 1, at + 1 + data[at]));
  at += data[at] + 1;
}
console.log(judgeRounds(n, edges, rounds).map((r) => r.join(" ")).join("\n"));
