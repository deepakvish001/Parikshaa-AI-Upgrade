const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i], b[i] are the costumes of actor i. Return [taken, spare] for every actor.
function dressActors(n, a, b) {
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const full = new Uint8Array(n + 1);
  for (let i = 0; i <= n; i++) parent[i] = i;
  const root = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let spare = n;
  const out = [];
  for (let i = 0; i < a.length; i++) {
    let p = root(a[i]);
    let q = root(b[i]);
    let taken = 1;
    if (p === q) {
      if (full[p]) {
        taken = 0;
      } else {
        full[p] = 1;
        spare -= size[p];
      }
    } else if (full[p] && full[q]) {
      taken = 0;
    } else {
      if (size[p] < size[q]) [p, q] = [q, p];
      if (full[p]) spare -= size[q];
      else if (full[q]) spare -= size[p];
      parent[q] = p;
      size[p] += size[q];
      full[p] = full[p] || full[q];
    }
    out.push([taken, spare]);
  }
  return out;
}

const a = [];
const b = [];
for (let i = 0; i < data[1]; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(dressActors(data[0], a, b).map((r) => r.join(" ")).join("\n"));
