const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// board is a list of strings. Return the smallest price, or -1.
function cheapestWire(R, C, board, across, down) {
  const source = R * C;
  const sink = R * C + 1;
  const V = R * C + 2;
  const graph = Array.from({ length: V }, () => []);
  const add = (u, v, room, cost) => {
    graph[u].push([v, room, cost, graph[v].length]);
    graph[v].push([u, 0, -cost, graph[u].length - 1]);
  };
  let dark = 0;
  let light = 0;
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (board[r][c] === "#") continue;
      const cell = r * C + c;
      if ((r + c) % 2) {
        light++;
        add(cell, sink, 2, 0);
        continue;
      }
      dark++;
      add(source, cell, 2, 0);
      if (r > 0 && board[r - 1][c] === ".") add(cell, cell - C, 1, down[r - 1][c]);
      if (r + 1 < R && board[r + 1][c] === ".") add(cell, cell + C, 1, down[r][c]);
      if (c > 0 && board[r][c - 1] === ".") add(cell, cell - 1, 1, across[r][c - 1]);
      if (c + 1 < C && board[r][c + 1] === ".") add(cell, cell + 1, 1, across[r][c]);
    }
  if (dark !== light) return -1;
  const potential = new Array(V).fill(0);
  let total = 0;
  for (let unit = 0; unit < 2 * dark; unit++) {
    const far = new Array(V).fill(Infinity);
    const done = new Array(V).fill(false);
    const back = new Array(V).fill(null);
    far[source] = 0;
    for (;;) {
      let u = -1;
      for (let v = 0; v < V; v++) if (!done[v] && far[v] !== Infinity && (u < 0 || far[v] < far[u])) u = v;
      if (u < 0) break;
      done[u] = true;
      for (const e of graph[u]) {
        if (!e[1]) continue;
        const now = far[u] + e[2] + potential[u] - potential[e[0]];
        if (now < far[e[0]]) {
          far[e[0]] = now;
          back[e[0]] = e;
        }
      }
    }
    if (far[sink] === Infinity) return -1;
    for (let v = 0; v < V; v++) if (far[v] !== Infinity) potential[v] += far[v];
    total += potential[sink];
    for (let v = sink; v !== source; ) {
      const e = back[v];
      e[1]--;
      const twin = graph[v][e[3]];
      twin[1]++;
      v = twin[0];
    }
  }
  return total;
}

const R = Number(data[0]);
const C = Number(data[1]);
const board = data.slice(2, 2 + R);
let at = 2 + R;
const across = Array.from({ length: R }, () => Array.from({ length: C - 1 }, () => Number(data[at++])));
const down = Array.from({ length: R - 1 }, () => Array.from({ length: C }, () => Number(data[at++])));
console.log(cheapestWire(R, C, board, across, down));
