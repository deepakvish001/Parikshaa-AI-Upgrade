const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// link i goes from from[i] to to[i]. Return the position of the link to remove.
function extraLink(n, from, to) {
  const into = new Int32Array(n + 1).fill(-1);
  const root = new Int32Array(n + 1);
  for (let s = 0; s <= n; s++) root[s] = s;
  const findRoot = (x) => {
    while (root[x] !== x) {
      root[x] = root[root[x]];
      x = root[x];
    }
    return x;
  };
  let first = -1;
  let second = -1;
  for (let i = 0; i < n; i++) {
    if (into[to[i]] >= 0) {
      first = into[to[i]];
      second = i;
    } else {
      into[to[i]] = i;
    }
  }
  for (let i = 0; i < n; i++) {
    if (i === second) continue;
    const a = findRoot(from[i]);
    const b = findRoot(to[i]);
    if (a === b) return first >= 0 ? first : i;
    root[b] = a;
  }
  return second;
}

const n = data[0];
const from = [];
const to = [];
for (let i = 0; i < n; i++) {
  from.push(data[2 * i + 1]);
  to.push(data[2 * i + 2]);
}
const i = extraLink(n, from, to);
console.log(from[i] + " " + to[i]);
