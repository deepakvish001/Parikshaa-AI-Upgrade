const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// cables[i] is [a, b], falls holds the fallen towers in order. Return n numbers.
function lostAfter(n, cables, falls) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of cables) {
    near[a].push(b);
    near[b].push(a);
  }
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const members = Array.from({ length: n + 1 }, (_, i) => [i]);
  const standing = new Array(n + 1).fill(false);
  const answer = new Array(n + 1).fill(0);
  const stand = (tower, when) => {
    standing[tower] = true;
    for (const other of near[tower]) {
      if (!standing[other]) continue;
      let a = root(parent, tower);
      let b = root(parent, other);
      if (a === b) continue;
      const control = root(parent, 1);
      if (a === control || b === control) {
        for (const t of members[a === control ? b : a]) answer[t] = when;
      }
      if (members[a].length < members[b].length) [a, b] = [b, a];
      parent[b] = a;
      for (const t of members[b]) members[a].push(t);
      members[b] = [];
    }
  };
  const gone = new Set(falls);
  answer[1] = -1;
  for (let t = 1; t <= n; t++) if (!gone.has(t)) stand(t, -1);
  for (let k = falls.length; k >= 1; k--) {
    const tower = falls[k - 1];
    stand(tower, k);
  }
  return answer.slice(1);
}

const [n, m, d] = data;
const cables = [];
for (let i = 0; i < m; i++) cables.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(lostAfter(n, cables, data.slice(3 + 2 * m, 3 + 2 * m + d)).join(" "));
