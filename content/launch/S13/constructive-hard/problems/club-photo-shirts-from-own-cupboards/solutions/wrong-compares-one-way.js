const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rivals[i] and shirts[i] are arrays, members count from 0. Return the colours, or [] if there is no way.
function pickShirts(n, rivals, shirts) {
  const wear = new Array(n).fill(0);
  // everybody linked to root without a and b, near ones first
  const reach = (root, a = -1, b = -1) => {
    const seen = new Array(n).fill(false);
    if (a >= 0) seen[a] = true;
    if (b >= 0) seen[b] = true;
    seen[root] = true;
    const order = [root];
    for (let i = 0; i < order.length; i++) {
      for (const w of rivals[order[i]]) {
        if (!seen[w]) {
          seen[w] = true;
          order.push(w);
        }
      }
    }
    return order;
  };
  const dress = (order) => {
    for (const v of order) wear[v] = shirts[v].find((c) => rivals[v].every((w) => wear[w] !== c));
    return wear;
  };

  for (let v = 0; v < n; v++) {
    if (shirts[v].length > rivals[v].length) return dress(reach(v).reverse());
  }
  for (let u = 0; u < n; u++) {
    for (const v of rivals[u]) {
      const c = shirts[u].find((x) => !shirts[v].includes(x));
      if (c === undefined || u > v) continue;
      wear[u] = c;
      return dress(reach(v, u).reverse());
    }
  }

  // all sets are the same, and everybody has the same number of rivals
  if (rivals[0].length === n - 1) return [];
  if (rivals[0].length === 2) return n % 2 === 0 ? dress(reach(0)) : [];
  let root = -1;
  let far = -1;
  for (const r of rivals[0]) {
    for (const u of rivals[r]) {
      if (u !== 0 && !rivals[0].includes(u)) [root, far] = [r, u];
    }
  }
  let order = reach(root, 0, far);
  if (order.length === n - 2) {
    wear[0] = wear[far] = shirts[0][0];
    return dress(order.reverse());
  }
  for (const y of rivals[0]) {
    for (const z of rivals[0]) {
      if (y >= z || rivals[y].includes(z)) continue;
      order = reach(0, y, z);
      if (order.length === n - 2) {
        wear[y] = wear[z] = shirts[0][0];
        return dress(order.reverse());
      }
    }
  }
  return [];
}

const [n, m] = data;
const rivals = Array.from({ length: n }, () => []);
for (let i = 0; i < m; i++) {
  const x = data[2 + 2 * i] - 1;
  const y = data[3 + 2 * i] - 1;
  rivals[x].push(y);
  rivals[y].push(x);
}
let at = 2 + 2 * m;
const shirts = [];
for (let i = 0; i < n; i++) {
  shirts.push(data.slice(at + 1, at + 1 + data[at]));
  at += 1 + data[at];
}
const wear = pickShirts(n, rivals, shirts);
console.log(wear.length ? wear.join(" ") : "-1");
