const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// steps holds [a, b, w]. Return the totals for the stations 3..n+2.
function unrelatedPassengers(n, steps) {
  const size = n + 2;
  const after = new Int32Array(size + 1), before = new Int32Array(size + 1); // first list forwards, second backwards
  const people = new Int32Array(size + 1);
  after[1] = 2;
  before[2] = 1;
  steps.forEach(([a, b, w], i) => {
    const fresh = i + 3;
    people[fresh] = w;
    after[fresh] = after[a];
    after[a] = fresh;
    before[fresh] = before[b];
    before[b] = fresh;
  });
  const second = [];
  for (let v = 2; v; v = before[v]) second.push(v);
  second.reverse();
  const place = new Int32Array(size + 1), earlier = new Float64Array(size + 1);
  const tree = new Float64Array(size + 1), total = new Array(size + 1).fill(0);
  let run = 0, seen = 0;
  second.forEach((v, i) => {
    place[v] = i + 1;
    earlier[v] = run; // passengers before v in the second list
    run += people[v];
  });
  for (let v = 1; v; v = after[v]) {
    let both = 0; // passengers before v in both lists
    for (let i = place[v]; i > 0; i &= i - 1) both += tree[i];
    total[v] = seen + earlier[v] - 2 * both;
    for (let i = place[v]; i <= size; i += i & -i) tree[i] += people[v];
    seen += people[v];
  }
  return total.slice(3);
}

const steps = [];
for (let i = 0; i < data[0]; i++) steps.push([data[3 * i + 1], data[3 * i + 2], data[3 * i + 3]]);
console.log(unrelatedPassengers(data[0], steps).join("\n"));
