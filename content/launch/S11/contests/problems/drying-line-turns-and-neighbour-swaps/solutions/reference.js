const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const T = [{ l: 0, r: 0, pri: 2, first: 0, step: 0, run: 0, size: 0, total: 0, flag: false }];

function make(a, d, c) {
  T.push({ l: 0, r: 0, pri: Math.random(), first: a, step: d, run: c, size: c, total: c * a + (d / 2) * c * (c - 1), flag: false });
  return T.length - 1;
}
function flip(t) {
  if (!t) return;
  const x = T[t];
  x.flag = !x.flag;
  const y = x.l;
  x.l = x.r;
  x.r = y;
  x.first += x.step * (x.run - 1);
  x.step = -x.step;
}
function push(t) {
  if (T[t].flag) {
    flip(T[t].l);
    flip(T[t].r);
    T[t].flag = false;
  }
}
function pull(t) {
  const x = T[t];
  x.size = T[x.l].size + T[x.r].size + x.run;
  x.total = T[x.l].total + T[x.r].total + x.run * x.first + (x.step / 2) * x.run * (x.run - 1);
}
function join(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (T[a].pri < T[b].pri) {
    push(a);
    T[a].r = join(T[a].r, b);
    pull(a);
    return a;
  }
  push(b);
  T[b].l = join(a, T[b].l);
  pull(b);
  return b;
}
function cut(t, k) {
  if (!t) return [0, 0];
  push(t);
  const before = T[T[t].l].size;
  if (k <= before) {
    const [x, y] = cut(T[t].l, k);
    T[t].l = y;
    pull(t);
    return [x, t];
  }
  if (k >= before + T[t].run) {
    const [x, y] = cut(T[t].r, k - before - T[t].run);
    T[t].r = x;
    pull(t);
    return [t, y];
  }
  const at = k - before;
  const tail = make(T[t].first + T[t].step * at, T[t].step, T[t].run - at);
  T[t].run = at;
  const rest = T[t].r;
  T[t].r = 0;
  pull(t);
  return [t, join(tail, rest)];
}

function sunnySums(n, actions) {
  const root = [make(1, 2, Math.floor((n + 1) / 2)), n > 1 ? make(2, 2, Math.floor(n / 2)) : 0];
  const answers = [];
  for (const [kind, l, r] of actions) {
    const lo = [Math.floor(l / 2), Math.floor((l - 1) / 2)];
    const hi = [Math.floor((r + 1) / 2), Math.floor(r / 2)];
    const head = [0, 0], mid = [0, 0], tail = [0, 0];
    for (let side = 0; side < 2; side++) {
      const [a, rest] = cut(root[side], lo[side]);
      const [b, c] = cut(rest, hi[side] - lo[side]);
      head[side] = a;
      mid[side] = b;
      tail[side] = c;
    }
    if (kind === 1) {
      flip(mid[0]);
      flip(mid[1]);
      if ((r - l + 1) % 2 === 0) mid.reverse();
    } else if (kind === 2) {
      mid.reverse();
    } else {
      answers.push(T[mid[l % 2 ? 0 : 1]].total);
    }
    for (let side = 0; side < 2; side++) root[side] = join(head[side], join(mid[side], tail[side]));  // viz: join
  }
  return answers;
}

const n = data[0], q = data[1];
const actions = [];
for (let i = 0; i < q; i++) actions.push([data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]]);
console.log(sunnySums(n, actions).join("\n"));
