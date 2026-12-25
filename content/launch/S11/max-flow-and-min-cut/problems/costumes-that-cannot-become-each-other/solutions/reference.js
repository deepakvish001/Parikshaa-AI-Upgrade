const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules[i] = [a, b]. Return the costumes of a largest group, in increasing order.
function largestGroup(n, rules) {
  const after = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of rules) after[a].push(b);
  const later = [[]];
  for (let start = 1; start <= n; start++) {
    const seen = new Array(n + 1).fill(false);
    seen[start] = true;
    const q = [start];
    for (let h = 0; h < q.length; h++)
      for (const y of after[q[h]])
        if (!seen[y]) {
          seen[y] = true;
          q.push(y);
        }
    later.push(q.slice(1));
  }
  const match = new Array(n + 1).fill(0);
  const augment = (x, used) => {
    for (const y of later[x]) {
      if (used[y]) continue;
      used[y] = true;
      if (!match[y] || augment(match[y], used)) {
        match[y] = x;
        return true;
      }
    }
    return false;
  };
  for (let x = 1; x <= n; x++) augment(x, new Array(n + 1).fill(false));
  const matched = new Set(match);
  const leftDone = new Array(n + 1).fill(false), rightDone = new Array(n + 1).fill(false);
  const q = [];
  for (let x = 1; x <= n; x++)
    if (!matched.has(x)) {
      leftDone[x] = true;
      q.push(x);
    }
  for (let h = 0; h < q.length; h++)
    for (const y of later[q[h]])
      if (!rightDone[y]) {
        rightDone[y] = true;
        const z = match[y];
        if (z && !leftDone[z]) {
          leftDone[z] = true;
          q.push(z);
        }
      }
  const group = [];
  for (let v = 1; v <= n; v++) if (leftDone[v] && !rightDone[v]) group.push(v);
  return group;
}

const n = data[0];
const rules = [];
for (let i = 0; i < data[1]; i++) rules.push([data[2 + 2 * i], data[3 + 2 * i]]);
const group = largestGroup(n, rules);
console.log(group.length);
console.log(group.join(" "));
