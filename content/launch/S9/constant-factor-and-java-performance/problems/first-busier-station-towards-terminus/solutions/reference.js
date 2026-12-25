const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// crowd[1..n]; track i joins a[i] and b[i]. Return the helpers of stations 1..n.
function busierStation(n, crowd, a, b) {
  const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(2 * n), to = new Int32Array(2 * n);
  let edges = 0;
  for (let i = 0; i < a.length; i++) {
    to[edges] = b[i];
    nxt[edges] = head[a[i]];
    head[a[i]] = edges++;
    to[edges] = a[i];
    nxt[edges] = head[b[i]];
    head[b[i]] = edges++;
  }
  const up = new Int32Array(n + 1), helper = new Array(n + 1).fill(0), path = new Int32Array(n + 1);
  const place = new Int32Array(n + 1), old = new Int32Array(n + 1), length = new Int32Array(n + 1);
  const todo = [1];
  let size = 0;
  while (todo.length > 0) {
    let v = todo.pop();
    if (v < 0) {
      v = -v;
      path[place[v]] = old[v];
      size = length[v];
      continue;
    }
    let low = 0, high = size;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (crowd[path[mid]] > crowd[v]) low = mid + 1;
      else high = mid;
    }
    helper[v] = low ? path[low - 1] : 0;
    place[v] = low;
    old[v] = path[low];
    length[v] = size;
    path[low] = v;
    size = low + 1;
    todo.push(-v);
    for (let e = head[v]; e >= 0; e = nxt[e])
      if (to[e] !== up[v]) {
        up[to[e]] = v;
        todo.push(to[e]);
      }
  }
  return helper.slice(1);
}

const n = data[0];
const crowd = [0, ...data.slice(1, n + 1)];
const a = [], b = [];
for (let i = n + 1; i + 1 < data.length; i += 2) {
  a.push(data[i]);
  b.push(data[i + 1]);
}
console.log(busierStation(n, crowd, a, b).join(" "));
