const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] for i = 2..n; floods has one array of caverns for each forecast. Return the answers.
function campZones(n, up, floods) {
  const P = 1009;
  const make = (length, value) => new Int32Array(length).fill(value);
  const size = make(n + 1, 1);
  const place = make(n + 1, 0);
  const room = make(n + 1, 0);
  const par = make(n, 0);
  const depth = make(n, 0);
  for (let v = n; v > 1; v--) size[up[v]] += size[v];
  // Every cavern gets its place in a depth-first order; par and depth use places.
  room[1] = 1;
  for (let v = 2; v <= n; v++) {
    const x = room[up[v]];
    place[v] = x;
    room[up[v]] += size[v];
    room[v] = x + 1;
    par[x] = place[up[v]];
    depth[x] = depth[par[x]] + 1;
  }
  const inv = make(P, 1);
  for (let i = 2; i < P; i++) inv[i] = ((P - Math.floor(P / i)) * inv[P % i]) % P;
  const prod = make(n, 1);
  const zeros = make(n, 0);
  const plus = make(n, 0);
  const rest = make(n, 0);
  for (let x = n - 1; x > 0; x--) {
    plus[x] = zeros[x] ? 1 : (prod[x] + 1) % P;
    if (plus[x]) prod[par[x]] = (prod[par[x]] * plus[x]) % P;
    else zeros[par[x]]++;
  }
  for (let x = 1; x < n; x++) {
    const left = zeros[par[x]] - (plus[x] === 0 ? 1 : 0);
    rest[x] = left ? 0 : (prod[par[x]] * inv[plus[x]]) % P;
  }
  const jump = [par];
  const mul = [rest];
  const add = [rest];
  const low = [par];
  for (let j = 0; 1 << (j + 1) <= n; j++) {
    const [u, a, b, r] = [jump[j], mul[j], add[j], low[j]];
    const next = [make(n, 0), make(n, 0), make(n, 0), make(n, 0)];
    for (let x = 0; x < n; x++) {
      const t = u[x];
      const y = x + (1 << j);
      next[0][x] = u[t];
      next[1][x] = (a[t] * a[x]) % P;
      next[2][x] = (a[t] * b[x] + b[t]) % P;
      next[3][x] = y < n ? Math.min(r[x], r[y]) : r[x];
    }
    jump.push(next[0]);
    mul.push(next[1]);
    add.push(next[2]);
    low.push(next[3]);
  }
  const meet = (x, y) => {
    // the lowest common place, x < y
    const j = 31 - Math.clz32(y - x);
    return Math.min(low[j][x + 1], low[j][y + 1 - (1 << j)]);
  };
  const now = make(n, 0);
  const gone = make(n, 0);
  const wet = make(n, 0);
  return floods.map((names) => {
    const marks = names.map((v) => place[v]).sort((x, y) => x - y);
    const all = new Set([0, ...marks]);
    for (let i = 0; i + 1 < marks.length; i++) all.add(meet(marks[i], marks[i + 1]));
    const points = [...all].sort((x, y) => x - y);
    for (const x of marks) wet[x] = 1;
    for (const x of points) {
      now[x] = prod[x];
      gone[x] = zeros[x];
    }
    let f = 0;
    for (let i = points.length - 1; i >= 0; i--) {
      let x = points[i];
      f = (wet[x] && now[x] === prod[x]) || gone[x] ? 0 : now[x];
      if (i === 0) break;
      const top = meet(points[i - 1], x);
      for (let d = depth[x] - depth[top] - 1, j = 0; d; d >>= 1, j++) {
        if (d & 1) {
          f = (mul[j][x] * f + add[j][x]) % P;
          x = jump[j][x];
        }
      }
      if (plus[x] === 0) gone[top]--;
      now[top] = (((now[top] * inv[plus[x]]) % P) * (f + 1)) % P;
    }
    for (const x of marks) wet[x] = 0;
    return f;
  });
}

const [n, q] = data;
const up = [0, 0, ...data.slice(2, n + 1)];
const floods = [];
for (let i = 0, at = n + 1; i < q; i++) {
  floods.push(data.slice(at + 1, at + 1 + data[at]));
  at += 1 + data[at];
}
console.log(campZones(n, up, floods).join("\n"));
