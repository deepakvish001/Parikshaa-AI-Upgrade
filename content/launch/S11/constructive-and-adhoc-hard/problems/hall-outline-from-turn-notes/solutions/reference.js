const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the corners as [x, y], or null if no hall has these turns.
function hallOutline(s) {
  const n = s.length;
  let difference = 0;
  for (const c of s) difference += c === "L" ? 1 : -1;
  if (Math.abs(difference) !== 4) return null;
  const mirrored = difference < 0;
  const left = [];
  const head = [];
  const before = [];
  const after = [];
  const gone = new Array(n).fill(false);
  const todo = [];
  for (let i = 0, d = 0; i < n; i++) {
    left.push((s[i] === "L") !== mirrored);
    d = (d + (left[i] ? 1 : 3)) % 4;
    head.push(d);
    before.push((i + n - 1) % n);
    after.push((i + 1) % n);
    todo.push(i);
  }
  const undo = [];
  let alive = n;
  while (alive > 4) {
    const c = todo.pop();
    const b = before[c];
    const a = before[b];
    if (gone[c] || left[c] || !left[a] || !left[b]) continue;
    const p = before[a];
    after[p] = c;
    before[c] = p;
    gone[a] = gone[b] = true;
    left[c] = true;
    alive -= 2;
    undo.push([a, b, c, p]);
    todo.push(after[after[c]], after[c]);
  }
  // wall i starts at corner i and lies on its own line; n and n + 1 are the two list heads
  const up = new Int32Array(n + 2);
  const down = new Int32Array(n + 2);
  const link = (u, v) => {
    up[u] = v;
    down[v] = u;
  };
  let start = 0;
  while (gone[start]) start++;
  const wall = [0, 0, 0, 0];
  for (let i = 0, at = start; i < 4; i++, at = after[at]) wall[head[at]] = at;
  link(n, wall[3]);
  link(wall[3], wall[1]);
  link(wall[1], n);
  link(n + 1, wall[0]);
  link(wall[0], wall[2]);
  link(wall[2], n + 1);
  const insert = (line, near, forward) => {
    const u = forward ? near : down[near];
    const v = up[u];
    link(u, line);
    link(line, v);
  };
  for (let i = undo.length - 1; i >= 0; i--) {
    const [a, b, c, p] = undo[i];
    insert(a, c, head[p] < 2);
    insert(b, p, head[c] < 2);
  }
  const rank = new Int32Array(n);
  for (let listHead = n; listHead < n + 2; listHead++) {
    let number = 0;
    for (let at = up[listHead]; at !== listHead; at = up[at]) rank[at] = ++number;
  }
  const corners = [];
  for (let i = 0; i < n; i++) {
    let u = (i + n - 1) % n;
    let v = i;
    if (head[u] % 2 === 0) [u, v] = [v, u];
    const x = mirrored ? n / 2 + 1 - rank[u] : rank[u];
    corners.push([x, rank[v]]);
  }
  return corners;
}

const out = [];
for (const s of data.slice(1)) {
  const corners = hallOutline(s);
  if (corners === null) out.push("-1");
  else for (const c of corners) out.push(c[0] + " " + c[1]);
}
console.log(out.join("\n"));
