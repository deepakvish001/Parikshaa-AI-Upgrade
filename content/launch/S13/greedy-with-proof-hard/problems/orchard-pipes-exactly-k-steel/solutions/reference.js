const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pipes holds [u, v, c, s], plots are 1-based, s = 1 is steel. Return the n answers.
function leastCosts(n, pipes) {
  const MISSING = 1e12; // the price of a plastic pipe that does not exist
  const up = new Int32Array(n + 1); // the next plot on the way to the root, 0 for a root
  const price = new Float64Array(n + 1); // the price of the pipe to it, -1 for steel
  const makeRoot = (v) => {
    let before = 0;
    let cost = 0;
    while (v) {
      const after = up[v];
      const old = price[v];
      up[v] = before;
      price[v] = cost;
      before = v;
      cost = old;
      v = after;
    }
  };
  // The pipes of one kind that Kruskal's rule keeps, cheap to dear.
  const useful = (kind) => {
    const group = Array.from({ length: n + 1 }, (_, v) => v);
    const top = (x) => {
      while (group[x] !== x) {
        group[x] = group[group[x]];
        x = group[x];
      }
      return x;
    };
    const sorted = pipes.filter((p) => p[3] === kind).sort((x, y) => x[2] - y[2]);
    return sorted.filter(([u, v]) => {
      const a = top(u);
      const b = top(v);
      group[a] = b;
      return a !== b;
    });
  };
  const plastic = useful(0);
  let total = MISSING * (n - 1 - plastic.length);
  for (const [u, v, c] of plastic) {
    makeRoot(u);
    up[u] = v;
    price[u] = c;
    total += c;
  }
  const changes = [];
  for (const [u, v, c] of useful(1)) {
    makeRoot(u);
    let x = v;
    let worst = v;
    while (up[x]) {
      if (price[x] > price[worst]) worst = x;
      x = up[x];
    }
    let saved = MISSING;
    if (x === u) {
      saved = price[worst];
      up[worst] = 0;
      price[worst] = 0;
    }
    makeRoot(v);
    up[v] = u;
    price[v] = -1;
    changes.push(c - saved);
  }
  changes.sort((x, y) => x - y);
  const answers = new Array(n).fill(-1);
  for (let k = 0; k <= changes.length; k++) {
    if (k) total += changes[k - 1];
    if (total < MISSING / 2) answers[k] = total;
  }
  return answers;
}

const [n, m] = data;
const pipes = [];
for (let i = 0; i < m; i++) pipes.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(leastCosts(n, pipes).join(" "));
