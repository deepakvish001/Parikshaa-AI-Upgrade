const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// events[i] is [t, x, y]; y is 0 for types 3 and 4. Return [size, groups] per type 4.
function groupLedger(n, events) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const members = new Array(n + 1).fill(1);
  const node = Array.from({ length: n + 1 }, (_, i) => i);
  let groups = n;
  const answers = [];
  const fresh = (count) => {
    parent.push(parent.length);
    members.push(count);
    return parent.length - 1;
  };
  for (const [t, x, y] of events) {
    let a = root(parent, node[x]);
    if (t === 1) {
      let b = root(parent, node[y]);
      if (a === b) continue;
      if (members[a] < members[b]) [a, b] = [b, a];
      parent[b] = a;
      members[a] += members[b];
      groups--;
    } else if (t === 2) {
      const b = root(parent, node[y]);
      if (a === b) continue;
      members[a]--;
      if (members[a] === 0) groups--;
      node[x] = fresh(0);
      parent[node[x]] = b;
      members[b]++;
    } else if (t === 3) {
      if (members[a] > 1) {
        members[a]--;
        node[x] = fresh(1);
        groups++;
      }
    } else {
      answers.push([members[a], groups]);
    }
  }
  return answers;
}

const events = [];
let at = 2;
for (let i = 0; i < data[1]; i++) {
  const t = data[at];
  events.push([t, data[at + 1], t <= 2 ? data[at + 2] : 0]);
  at += t <= 2 ? 3 : 2;
}
console.log(groupLedger(data[0], events).map((row) => row.join(" ")).join("\n"));
