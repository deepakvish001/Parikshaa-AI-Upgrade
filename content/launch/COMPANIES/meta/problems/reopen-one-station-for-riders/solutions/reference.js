const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w and isOpen are 1-indexed; links is a list of [u, v]. Return [station, value].
function reopenStation(n, w, isOpen, links) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of links) {
    near[u].push(v);
    near[v].push(u);
  }
  const zone = new Int32Array(n + 1);
  const value = [0];
  let best = 0;
  for (let s = 1; s <= n; s++) {
    if (!isOpen[s] || zone[s]) continue;
    const number = value.length;
    zone[s] = number;
    const todo = [s];
    let total = 0;
    while (todo.length) {
      const a = todo.pop();
      total += w[a];
      for (const b of near[a]) {
        if (isOpen[b] && !zone[b]) {
          zone[b] = number;
          todo.push(b);
        }
      }
    }
    value.push(total);
    best = Math.max(best, total);
  }
  let station = 0;
  const used = new Int32Array(value.length);
  for (let c = 1; c <= n; c++) {
    if (isOpen[c]) continue;
    let total = w[c];
    for (const b of near[c]) {
      const z = zone[b];
      if (z && used[z] !== c) {
        used[z] = c;
        total += value[z];
      }
    }
    if (total > best) {
      best = total;
      station = c;
    }
  }
  return [station, best];
}

const [n, m] = data;
const w = [0, ...data.slice(2, 2 + n)];
const isOpen = [0, ...data.slice(2 + n, 2 + 2 * n)];
const links = [];
for (let i = 0; i < m; i++) links.push([data[2 + 2 * n + 2 * i], data[3 + 2 * n + 2 * i]]);
console.log(reopenStation(n, w, isOpen, links).join(" "));
