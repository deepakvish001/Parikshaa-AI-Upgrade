const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// events[i] is [kind, a, b, s], with s = 0 for a question. Return the answers.
function pairWeights(n, events) {
  const parent = Array.from({ length: n + 1 }, (_, v) => v);
  const sign = new Array(n + 1).fill(1);
  const offset = new Array(n + 1).fill(0);
  const value = new Array(n + 1).fill(null);
  const find = (v) => {
    const path = [];
    while (parent[v] !== v) {
      path.push(v);
      v = parent[v];
    }
    for (let i = path.length - 1; i >= 0; i--) {
      const u = path[i];
      const p = parent[u];
      if (p === v) continue;
      offset[u] += sign[u] * offset[p];
      sign[u] *= sign[p];
      parent[u] = v;
    }
    return v;
  };
  const answers = [];
  for (const [kind, a, b, s] of events) {
    const ra = find(a);
    const rb = find(b);
    const sa = sign[a];
    const sb = sign[b];
    const da = offset[a];
    const db = offset[b];
    if (kind === "?") {
      if (ra === rb && sa !== sb) answers.push(da + db);
      else if (value[ra] !== null && value[rb] !== null) answers.push(sa * value[ra] + da + sb * value[rb] + db);
      else answers.push(-1);
    } else if (ra !== rb) {
      parent[rb] = ra;
      sign[rb] = -sa * sb;
      offset[rb] = sb * (s - da - db);
      if (value[ra] === null && value[rb] !== null) value[ra] = (value[rb] - offset[rb]) * sign[rb];
    } else if (sa === sb) {
      value[ra] = (sa * (s - da - db)) / 2;
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
const events = [];
let at = 2;
for (let i = 0; i < q; i++) {
  const kind = data[at];
  const a = Number(data[at + 1]);
  const b = Number(data[at + 2]);
  at += 3;
  let s = 0;
  if (kind === "+") s = Number(data[at++]);
  events.push([kind, a, b, s]);
}
console.log(pairWeights(n, events).join("\n"));
