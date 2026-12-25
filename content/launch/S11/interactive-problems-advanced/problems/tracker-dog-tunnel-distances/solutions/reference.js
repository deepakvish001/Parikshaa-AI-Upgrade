const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let up = [];
let secretRoom = 1;
let used = 0;
let limit = 0;

function ask(v) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  let a = v;
  let b = secretRoom;
  let steps = 0;
  while (a !== b) {
    if (a > b) a = up[a];
    else b = up[b];
    steps++;
  }
  return steps;
}

function findRoom(n, parent) {
  const size = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const light = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    size[p] += size[v];
    if (!heavy[p]) heavy[p] = v;
    else if (size[v] > size[heavy[p]]) {
      light[p] = heavy[p];
      heavy[p] = v;
    } else light[p] = v;
  }
  for (let v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
  const d = ask(1);
  let top = 1;
  while (depth[top] < d) {
    const path = [top];
    while (heavy[path[path.length - 1]]) path.push(heavy[path[path.length - 1]]);
    const end = path[path.length - 1];
    const meet = (d + depth[end] - ask(end)) >> 1;
    const room = path[meet - depth[top]];
    if (meet === d) return room;
    top = light[room];
  }
  return top;
}

const n = data[0];
secretRoom = data[1];
up = [0, 0, ...data.slice(2, n + 1)];
limit = 32 - Math.clz32(n);
console.log(findRoom(n, up));
