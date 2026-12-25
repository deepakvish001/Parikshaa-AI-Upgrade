const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parcel i lies on row r[i], column c[i]. Return how many parcels can be picked up.
function mostRemovable(r, c) {
  const rows = new Map();
  const cols = new Map();
  const parent = [];
  const node = (table, key) => {
    if (!table.has(key)) {
      table.set(key, parent.length);
      parent.push(parent.length);
    }
    return table.get(key);
  };
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let joins = 0;
  for (let i = 0; i < r.length; i++) {
    const a = find(node(rows, r[i]));
    const b = find(node(cols, c[i]));
    if (a !== b) {
      parent[a] = b;
      joins++;
    }
  }
  return r.length - (parent.length - joins);
}

const r = [];
const c = [];
for (let i = 0; i < data[0]; i++) {
  r.push(data[1 + 2 * i]);
  c.push(data[2 + 2 * i]);
}
console.log(mostRemovable(r, c));
