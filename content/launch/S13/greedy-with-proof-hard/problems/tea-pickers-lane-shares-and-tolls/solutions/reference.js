const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Leftist heaps, largest gain on top; more[x] still has to be added to everything below x.
const gainOf = [0];
const more = [0];
const left = [0];
const right = [0];
const rank = [0];

function settle(x) {
  for (const y of [left[x], right[x]]) {
    if (y !== 0) {
      gainOf[y] += more[x];
      more[y] += more[x];
    }
  }
  more[x] = 0;
}

function join(x, y) {
  if (x === 0 || y === 0) return x + y;
  if (gainOf[y] > gainOf[x]) [x, y] = [y, x];
  settle(x);
  right[x] = join(right[x], y);
  if (rank[left[x]] < rank[right[x]]) [left[x], right[x]] = [right[x], left[x]];
  rank[x] = rank[right[x]] + 1;
  return x;
}

function withoutTop(x) {
  settle(x);
  return join(left[x], right[x]);
}

// Arrays are 1-based (places 0 and 1 are not used); shares[v] is the list c_1..c_t. Return m numbers.
function bestHarvest(n, m, parent, toll, shares) {
  const root = new Array(n + 1).fill(0);
  const forever = new Array(n + 1).fill(null); // the gain of every later picker
  for (let v = n; v >= 2; v--) {
    if (forever[v] === null) forever[v] = 0;
    const fresh = [];
    for (const share of shares[v]) {
      let gain = forever[v];
      if (root[v] !== 0 && gainOf[root[v]] > gain) {
        gain = gainOf[root[v]];
        root[v] = withoutTop(root[v]);
      }
      fresh.push(gainOf.length);
      gainOf.push(gain + share);
      more.push(0);
      left.push(0);
      right.push(0);
      rank.push(1);
    }
    for (const x of fresh) root[v] = join(root[v], x);
    if (root[v] !== 0) {
      gainOf[root[v]] -= toll[v];
      more[root[v]] -= toll[v];
    }
    forever[v] -= toll[v];
    const up = parent[v];
    root[up] = join(root[up], root[v]);
    if (forever[up] === null || forever[v] > forever[up]) forever[up] = forever[v];
  }
  const answers = [];
  let total = 0;
  for (let k = 0; k < m; k++) {
    if (root[1] !== 0 && gainOf[root[1]] > forever[1]) {
      total += gainOf[root[1]];
      root[1] = withoutTop(root[1]);
    } else {
      total += forever[1];
    }
    answers.push(total);
  }
  return answers;
}

const [n, m] = data;
const parent = [0, 0];
const toll = [0, 0];
const shares = [[], []];
let at = 2;
for (let v = 2; v <= n; v++) {
  parent.push(data[at]);
  toll.push(data[at + 1]);
  const t = data[at + 2];
  shares.push(data.slice(at + 3, at + 3 + t));
  at += 3 + t;
}
console.log(bestHarvest(n, m, parent, toll, shares).join(" "));
