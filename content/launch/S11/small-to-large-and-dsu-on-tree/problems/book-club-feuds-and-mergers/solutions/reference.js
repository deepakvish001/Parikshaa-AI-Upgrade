const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// event i is (t[i], a[i], b[i]). Return one character, Y or N, for each event.
function answerEvents(n, t, a, b) {
  const parent = [];
  const enemies = [];
  const weight = new Array(n + 1).fill(0);
  for (let v = 0; v <= n; v++) {
    parent.push(v);
    enemies.push(new Set());
  }
  const root = (v) => {
    while (parent[v] !== v) v = parent[v] = parent[parent[v]];
    return v;
  };
  const out = [];
  for (let i = 0; i < t.length; i++) {
    let x = root(a[i]);
    let y = root(b[i]);
    if (t[i] === 1) {
      if (x === y) {
        out.push("N");
        continue;
      }
      enemies[x].add(y);
      enemies[y].add(x);
      weight[x]++;
      weight[y]++;
      out.push("Y");
    } else if (x === y) {
      out.push("Y");
    } else if (enemies[x].has(y)) {
      out.push("N");
    } else {
      if (weight[x] < weight[y]) [x, y] = [y, x];
      parent[y] = x;
      weight[x] += weight[y];
      for (const other of enemies[y]) {
        enemies[other].delete(y);
        enemies[other].add(x);
        enemies[x].add(other);
      }
      enemies[y] = null;
      out.push("Y");
    }
  }
  return out.join("");
}

const [n, q] = data;
const t = [];
const a = [];
const b = [];
for (let i = 0; i < q; i++) {
  t.push(data[2 + 3 * i]);
  a.push(data[3 + 3 * i]);
  b.push(data[4 + 3 * i]);
}
console.log(answerEvents(n, t, a, b));
