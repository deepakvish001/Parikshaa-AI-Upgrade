const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// events[i] is [t, a, b]. Return "yes"/"no" for each question.
function sameCircle(n, events) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const answers = [];
  for (const [t, a, b] of events) {
    let ra = root(parent, a);
    let rb = root(parent, b);
    if (t === 1) {
      if (ra === rb) continue;
      if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
      parent[rb] = ra;
      size[ra] += size[rb];
    } else {
      answers.push(ra === rb ? "yes" : "no");
    }
  }
  return answers;
}

const n = data[0];
const events = [];
for (let i = 0; i < data[1]; i++) events.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(sameCircle(n, events).join("\n"));
