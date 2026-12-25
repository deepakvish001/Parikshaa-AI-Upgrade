const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function ratingsWithoutOne(start, perf) {
  const n = perf.length;
  const parent = Int32Array.from({ length: n }, (_, i) => i);
  const value = new Int32Array(n), active = new Int32Array(n);
  const holder = new Int32Array(4001), stamp = new Int32Array(4001).fill(-1);
  let real = start, size = 0;
  for (let i = 0; i < n; i++) {
    const p = perf[i];
    let kept = 0;
    for (let j = 0; j < size; j++) {
      const node = active[j];
      const v = (3 * value[node] + p) >> 2;
      if (stamp[v] === i) {
        parent[node] = holder[v];
      } else {
        value[node] = v;
        stamp[v] = i;
        holder[v] = node;
        active[kept++] = node;
      }
    }
    if (stamp[real] === i) {
      parent[i] = holder[real];
    } else {
      value[i] = real;
      active[kept++] = i;
    }
    size = kept;
    real = (3 * real + p) >> 2;
  }
  return Array.from({ length: n }, (_, i) => {
    let node = i;
    while (parent[node] !== node) node = parent[node] = parent[parent[node]];
    return value[node];
  });
}

const [n, start] = data;
console.log(ratingsWithoutOne(start, data.slice(2, 2 + n)).join(" "));
