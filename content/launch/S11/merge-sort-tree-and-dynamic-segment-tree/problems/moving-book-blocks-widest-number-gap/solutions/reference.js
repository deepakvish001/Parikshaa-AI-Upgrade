const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// books[i] is [room, number]; moves[j] is [u, v, a, b]. Return [gap of u, gap of v] for every move.
function widestGaps(s, books, moves) {
  const ROOM = 1 << 22;
  const L = new Int32Array(ROOM), R = new Int32Array(ROOM), low = new Int32Array(ROOM), high = new Int32Array(ROOM), gap = new Int32Array(ROOM);
  let used = 0;
  const pull = (v) => {
    const x = L[v], y = R[v];
    if (x && y) {
      low[v] = low[x];
      high[v] = high[y];
      gap[v] = Math.max(gap[x], gap[y], low[y] - high[x]);
    } else {
      const c = x || y;
      low[v] = low[c];
      high[v] = high[c];
      gap[v] = gap[c];
    }
  };
  const add = (v, lo, hi, number) => {
    if (!v) v = ++used;
    if (lo === hi) {
      low[v] = high[v] = number;
      return v;
    }
    const mid = lo + Math.floor((hi - lo) / 2);
    if (number <= mid) L[v] = add(L[v], lo, mid, number);
    else R[v] = add(R[v], mid + 1, hi, number);
    pull(v);
    return v;
  };
  let piece = 0;
  const cut = (v, lo, hi, a, b) => {
    piece = 0;
    if (!v || b < lo || hi < a) return v;
    if (a <= lo && hi <= b) {
      piece = v;
      return 0;
    }
    const mid = lo + Math.floor((hi - lo) / 2);
    const w = ++used;
    L[v] = cut(L[v], lo, mid, a, b);
    L[w] = piece;
    R[v] = cut(R[v], mid + 1, hi, a, b);
    R[w] = piece;
    piece = 0;
    if (L[w] || R[w]) {
      pull(w);
      piece = w;
    }
    if (!L[v] && !R[v]) return 0;
    pull(v);
    return v;
  };
  const merge = (v, w) => {
    if (!v || !w) return v || w;
    L[v] = merge(L[v], L[w]);
    R[v] = merge(R[v], R[w]);
    pull(v);
    return v;
  };
  const root = new Array(s + 1).fill(0);
  for (const [room, number] of books) root[room] = add(root[room], 1, 1000000000, number);
  return moves.map(([u, v, a, b]) => {
    root[u] = cut(root[u], 1, 1000000000, a, b);
    root[v] = merge(root[v], piece);
    return [gap[root[u]], gap[root[v]]];
  });
}

const n = data[0], s = data[1], q = data[2];
const books = [], moves = [];
for (let i = 0; i < n; i++) books.push(data.slice(3 + 2 * i, 5 + 2 * i));
for (let j = 0; j < q; j++) moves.push(data.slice(3 + 2 * n + 4 * j, 7 + 2 * n + 4 * j));
console.log(widestGaps(s, books, moves).map((r) => r.join(" ")).join("\n"));
