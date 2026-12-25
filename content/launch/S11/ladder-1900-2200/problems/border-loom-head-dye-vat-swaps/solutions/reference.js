const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const NAMES = ["RGB", "RBG", "GRB", "GBR", "BRG", "BGR"];
// table[x] holds the next state on R, G and B. An order is [kind, l, r, last].
// Return the answers of the orders of kind 2.
function runHead(table, border, orders) {
  const perm = NAMES.map((word) => [...word].map((c) => "RGB".indexOf(c)));
  const after = perm.map((a) => perm.map((b) => perm.findIndex((p) => p.every((v, c) => v === a[b[c]]))));
  const s = table.length, n = border.length;
  const f = new Uint8Array(4 * n * 48);
  const tag = new Uint8Array(4 * n);
  const old = new Uint8Array(48);
  const pull = (v) => {
    for (let p = 0; p < 6; p++)
      for (let x = 0; x < s; x++)
        f[v * 48 + p * 8 + x] = f[(2 * v + 1) * 48 + p * 8 + f[2 * v * 48 + p * 8 + x]];
  };
  const paint = (v, p) => {
    for (let i = 0; i < 48; i++) old[i] = f[v * 48 + i];
    for (let i = 0; i < 6; i++)
      for (let x = 0; x < s; x++) f[v * 48 + i * 8 + x] = old[after[i][p] * 8 + x];
    tag[v] = after[p][tag[v]];
  };
  const push = (v) => {
    if (tag[v]) {
      paint(2 * v, tag[v]);
      paint(2 * v + 1, tag[v]);
      tag[v] = 0;
    }
  };
  const build = (v, lo, hi) => {
    if (lo === hi) {
      const c = "RGB".indexOf(border[lo]);
      for (let p = 0; p < 6; p++)
        for (let x = 0; x < s; x++) f[v * 48 + p * 8 + x] = table[x][perm[p][c]];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    pull(v);
  };
  const update = (v, lo, hi, l, r, p) => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) return paint(v, p);
    push(v);
    const mid = (lo + hi) >> 1;
    update(2 * v, lo, mid, l, r, p);
    update(2 * v + 1, mid + 1, hi, l, r, p);
    pull(v);
  };
  const walk = (v, lo, hi, l, r, x) => {
    if (r < lo || hi < l) return x;
    if (l <= lo && hi <= r) return f[v * 48 + x];
    push(v);
    const mid = (lo + hi) >> 1;
    return walk(2 * v + 1, mid + 1, hi, l, r, walk(2 * v, lo, mid, l, r, x));
  };
  build(1, 0, n - 1);
  const answers = [];
  for (const [kind, l, r, last] of orders) {
    if (kind === "1") update(1, 0, n - 1, l - 1, r - 1, NAMES.indexOf(last));
    else answers.push(walk(1, 0, n - 1, l - 1, r - 1, Number(last)));
  }
  return answers;
}

const q = Number(data[1]), s = Number(data[2]);
const table = [];
for (let x = 0; x < s; x++) table.push(data.slice(3 + 3 * x, 6 + 3 * x).map(Number));
let at = 3 + 3 * s;
const border = data[at++];
const orders = [];
for (let i = 0; i < q; i++, at += 4) orders.push(data.slice(at, at + 4));
console.log(runHead(table, border, orders).join("\n"));
