const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tunnels: [u, v, w], questions: [c, k]. Return the answers.
function kthHardest(n, tunnels, questions) {
  const values = [...new Set(tunnels.map((t) => t[2]))].sort((a, b) => a - b);
  const place = new Map(values.map((w, i) => [w, i]));
  let levels = 0;
  while (1 << levels < values.length) levels++;
  const LIMIT = 2 ** 52;
  const printOf = values.map(() => Math.floor(Math.random() * LIMIT));
  // node 0 is the empty tree; mark is the sum of the fingerprints of all numbers below a node
  const room = 2 * (tunnels.length + 1) * (levels + 1) + 2;
  const left = new Int32Array(room);
  const right = new Int32Array(room);
  const many = new Int32Array(room);
  const mark = new Float64Array(room);
  let used = 1;
  const insert = (root, spot) => {
    const first = used;
    for (let bit = levels; bit >= 0; bit--) {
      many[used] = many[root] + 1;
      const sum = mark[root] + printOf[spot];
      mark[used] = sum >= LIMIT ? sum - LIMIT : sum;
      if (bit > 0) {
        if ((spot >> (bit - 1)) & 1) {
          left[used] = left[root];
          right[used] = used + 1;
          root = right[root];
        } else {
          right[used] = right[root];
          left[used] = used + 1;
          root = left[root];
        }
      }
      used++;
    }
    return first;
  };
  const better = (a, b) => {
    if (b < 0) return true;
    if (mark[a] === mark[b]) return false;
    for (let s = 0; s < levels; s++) {
      const c = right[a];
      const d = right[b];
      if (mark[c] === mark[d]) {
        a = left[a];
        b = left[b];
      } else {
        a = c;
        b = d;
      }
    }
    return many[a] < many[b];
  };
  // calm: the dynamite is still there; blast: at most one tunnel is blasted
  const calm = new Int32Array(n + 1).fill(-1);
  const blast = new Int32Array(n + 1).fill(-1);
  calm[1] = blast[1] = 0;
  for (const [u, v, w] of tunnels.slice().sort((a, b) => a[0] - b[0])) {
    if (calm[u] < 0) continue;
    const spot = place.get(w);
    if (better(calm[u], blast[v])) blast[v] = calm[u];
    for (const best of [calm, blast]) {
      const before = used;
      const now = insert(best[u], spot);
      if (better(now, best[v])) best[v] = now;
      else used = before;
    }
  }
  return questions.map(([c, k]) => {
    let at = blast[c];
    if (at < 0) return -1;
    if (many[at] < k) return 0;
    let spot = 0;
    for (let s = 0; s < levels; s++) {
      const hard = many[right[at]];
      if (k <= hard) {
        at = right[at];
        spot = 2 * spot + 1;
      } else {
        k -= hard;
        at = left[at];
        spot = 2 * spot;
      }
    }
    return values[spot];
  });
}

const [n, m, q] = data;
const tunnels = [];
for (let i = 0; i < m; i++) tunnels.push(data.slice(3 + 3 * i, 6 + 3 * i));
const questions = [];
for (let j = 0; j < q; j++) questions.push(data.slice(3 + 3 * m + 2 * j, 5 + 3 * m + 2 * j));
console.log(kthHardest(n, tunnels, questions).join("\n"));
