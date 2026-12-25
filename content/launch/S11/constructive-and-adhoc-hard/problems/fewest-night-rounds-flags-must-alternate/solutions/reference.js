const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// bridges[e] = [u, v, colour]. Return one list per round: [start, bridge numbers from 1].
function nightRounds(n, bridges) {
  const m = bridges.length;
  const end = new Int32Array(2 * m);
  const red = Array.from({ length: n + 1 }, () => []);
  const white = Array.from({ length: n + 1 }, () => []);
  bridges.forEach(([u, v, c], e) => {
    const side = c === "R" ? red : white;
    side[u].push(2 * e);
    side[v].push(2 * e + 1);
    end[2 * e] = u;
    end[2 * e + 1] = v;
  });
  const up = Int32Array.from({ length: m }, (_, i) => i);
  const open = new Uint8Array(m);
  const root = (x) => {
    while (up[x] !== x) x = up[x] = up[up[x]];
    return x;
  };
  const join = (a, b) => {
    up[a] = b;
    open[b] |= open[a];
  };
  const spots = [];
  for (let v = 1; v <= n; v++) {
    const rows = [];
    for (let i = 0; i < Math.max(red[v].length, white[v].length); i++) {
      const x = i < red[v].length ? red[v][i] : -1;
      const y = i < white[v].length ? white[v][i] : -1;
      rows.push([x, y]);
      if (x >= 0 && y >= 0 && root(x >> 1) !== root(y >> 1)) join(root(x >> 1), root(y >> 1));
    }
    spots.push(rows);
  }
  for (const rows of spots)
    for (const [x, y] of rows) if (x < 0 || y < 0) open[root(Math.max(x, y) >> 1)] = 1;
  const mate = new Int32Array(2 * m).fill(-1);
  for (const rows of spots) {
    for (let i = 1; i < rows.length; i++) {
      const a = root(Math.max(...rows[0]) >> 1);
      const b = root(Math.max(...rows[i]) >> 1);
      if (a !== b && !(open[a] && open[b])) {
        [rows[0][1], rows[i][1]] = [rows[i][1], rows[0][1]];
        join(a, b);
      }
    }
    for (const [x, y] of rows) if (x >= 0 && y >= 0) { mate[x] = y; mate[y] = x; }
  }
  const done = new Uint8Array(m);
  const rounds = [];
  const order = [];
  for (let h = 0; h < 2 * m; h++) if (mate[h] < 0) order.push(h);
  for (let h = 0; h < 2 * m; h += 2) order.push(h);
  for (let h of order) {
    if (done[h >> 1]) continue;
    const path = [end[h]];
    while (h >= 0 && !done[h >> 1]) {
      done[h >> 1] = 1;
      path.push((h >> 1) + 1);
      h = mate[h ^ 1];
    }
    rounds.push(path);
  }
  return rounds;
}

const n = Number(data[0]), m = Number(data[1]);
const bridges = [];
for (let i = 0; i < m; i++) bridges.push([Number(data[2 + 3 * i]), Number(data[3 + 3 * i]), data[4 + 3 * i]]);
const rounds = nightRounds(n, bridges);
const out = [rounds.length];
for (const r of rounds) out.push([r[0], r.length - 1, ...r.slice(1)].join(" "));
console.log(out.join("\n"));
