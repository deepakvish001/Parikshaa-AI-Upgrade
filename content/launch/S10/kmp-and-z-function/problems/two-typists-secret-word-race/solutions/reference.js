const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function automaton(w) {
  const n = w.length;
  const pi = new Int32Array(n);
  const table = [];
  for (let i = 0; i < n; i++) {
    if (i) {
      let j = pi[i - 1];
      while (j && w[i] !== w[j]) j = pi[j - 1];
      if (w[i] === w[j]) j++;
      pi[i] = j;
    }
    const row = i ? table[pi[i - 1]].slice() : new Int32Array(26);
    row[w.charCodeAt(i) - 97] = i + 1;
    table.push(row);
  }
  return table;
}

// Return "Meena L", "Raju L" or "Draw".
function raceWinner(a, b, x, y) {
  const da = automaton(a), db = automaton(b);
  const states = [[0, 0, 0]];
  const ids = new Map([[0, 2]]);
  const before = [[], [], []];
  const left = [0, 0, 0];
  for (let head = 0; head < states.length; head++) {
    const [i, j, t] = states[head];
    const u = head + 2;
    for (const ch of t ? y : x) {
      const c = ch.charCodeAt(0) - 97;
      const ni = da[i][c], nj = db[j][c];
      let v;
      if (ni === a.length) v = 0;
      else if (nj === b.length) v = 1;
      else {
        const key = (ni * b.length + nj) * 2 + (1 - t);
        v = ids.get(key);
        if (v === undefined) {
          v = states.length + 2;
          ids.set(key, v);
          states.push([ni, nj, 1 - t]);
          before.push([]);
          left.push(0);
        }
      }
      before[v].push(u);
      left[u]++;
    }
  }
  const who = new Array(before.length).fill(0), dist = new Array(before.length).fill(0);
  who[0] = 1;
  who[1] = 2;
  const order = [0, 1];
  for (let h = 0; h < order.length; h++) {
    const v = order[h];
    for (const u of before[v]) {
      if (who[u]) continue;
      const mover = states[u - 2][2] + 1;
      left[u]--;
      if (who[v] === mover || left[u] === 0) {
        who[u] = who[v];
        dist[u] = dist[v] + 1;
        order.push(u);
      }
    }
  }
  if (!who[2]) return "Draw";
  return (who[2] === 1 ? "Meena " : "Raju ") + dist[2];
}

console.log(raceWinner(data[0], data[1], data[2], data[3]));
