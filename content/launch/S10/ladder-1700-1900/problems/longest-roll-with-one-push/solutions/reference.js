const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function join(a, b) {
  const [al, ap0, ap1, as0, as1, ab] = a;
  const [bl, bp0, bp1, bs0, bs1, bb] = b;
  const p0 = ap0 === al ? al + bp0 : ap0;
  const s0 = bs0 === bl ? bl + as0 : bs0;
  const p1 = ap0 === al ? al + bp1 : ap1 === al ? al + bp0 : ap1;
  const s1 = bs0 === bl ? bl + as1 : bs1 === bl ? bl + as0 : bs1;
  return [al + bl, p0, p1, s0, s1, Math.max(ab, bb, as1 + bp0, as0 + bp1)];
}

function longestRolls(h, P, changes) {
  const n = h.length;
  let size = 1;
  while (size < n) size *= 2;
  const leaf = (rise) => (rise <= 0 ? [1, 1, 1, 1, 1, 1] : rise <= P ? [1, 0, 1, 0, 1, 1] : [1, 0, 0, 0, 0, 0]);
  const d = new Array(n).fill(0);
  const tree = Array.from({ length: 2 * size }, () => [1, 0, 0, 0, 0, 0]);
  for (let i = 0; i + 1 < n; i++) {
    d[i] = h[i + 1] - h[i];
    tree[size + i] = leaf(d[i]);
  }
  for (let i = size - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
  const answer = [];
  for (const [l, r, x] of changes) {
    const ends = [l - 2, r - 1];
    const delta = [x, -x];
    for (let k = 0; k < 2; k++) {
      const at = ends[k];
      if (at < 0 || at >= n - 1) continue;
      d[at] += delta[k];
      let node = size + at;
      tree[node] = leaf(d[at]);
      for (node >>= 1; node > 0; node >>= 1) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
    }
    answer.push(tree[1][5] + 1);
  }
  return answer;
}

const [n, q, P] = data;
const h = data.slice(3, 3 + n);
const changes = [];
for (let k = 0; k < q; k++) changes.push(data.slice(3 + n + 3 * k, 6 + n + 3 * k));
console.log(longestRolls(h, P, changes).join("\n"));
