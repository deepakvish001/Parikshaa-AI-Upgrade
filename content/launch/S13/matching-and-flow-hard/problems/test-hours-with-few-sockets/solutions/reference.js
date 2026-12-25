const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tests: array of [chemist, machine], numbered from 1. Return [hours, array of hours].
function planTests(a, b, k, tests) {
  const total = tests.length;
  const nodes = a + b;
  const ends = tests.map(([u, v]) => [u - 1, a + v - 1]);
  const degree = new Array(nodes).fill(0);
  let hours = Math.ceil(total / k);
  for (const [u, v] of ends) hours = Math.max(hours, ++degree[u], ++degree[v]);
  const at = Array.from({ length: nodes }, () => new Int32Array(hours + 1).fill(-1));
  const hour = new Array(total).fill(0);
  const load = new Array(hours + 1).fill(0);
  const chain = (node, p, q) => {
    const path = [];
    let t = at[node][p];
    while (t >= 0) {
      path.push(t);
      node = ends[t][0] + ends[t][1] - node;
      [p, q] = [q, p];
      t = at[node][p];
    }
    return path;
  };
  const turn = (path, p, q) => {
    for (const t of path) {
      at[ends[t][0]][hour[t]] = -1;
      at[ends[t][1]][hour[t]] = -1;
      load[hour[t]]--;
    }
    for (const t of path) {
      hour[t] = p + q - hour[t];
      at[ends[t][0]][hour[t]] = t;
      at[ends[t][1]][hour[t]] = t;
      load[hour[t]]++;
    }
  };
  for (let i = 0; i < total; i++) {
    const [u, v] = ends[i];
    const p = at[u].indexOf(-1, 1);
    const q = at[v].indexOf(-1, 1);
    if (at[v][p] !== -1) turn(chain(v, p, q), p, q);
    hour[i] = p;
    at[u][p] = i;
    at[v][p] = i;
    load[p]++;
  }
  let q = 1;
  for (let p = 1; p <= hours; p++) {
    while (load[p] > k) {
      while (load[q] >= k) q++;
      for (let node = 0; node < nodes; node++) {
        if (at[node][p] < 0 || at[node][q] !== -1) continue;
        const path = chain(node, p, q);
        if (path.length % 2 === 1) {
          turn(path, p, q);
          if (load[p] === k || load[q] === k) break;
        }
      }
    }
  }
  return [hours, hour];
}

const [a, b, e, k] = data;
const tests = [];
for (let i = 0; i < e; i++) tests.push([data[4 + 2 * i], data[5 + 2 * i]]);
const [hours, hour] = planTests(a, b, k, tests);
console.log(hours + "\n" + hour.join(" "));
