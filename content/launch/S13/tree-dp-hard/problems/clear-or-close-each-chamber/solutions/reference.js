const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] for i = 2..n, days[i] and coal[i] for i = 1..n. Return n pairs [with, without].
function withAndWithout(n, limit, up, days, coal) {
  const size = new Int32Array(n + 1).fill(1);
  const place = new Int32Array(n + 1);
  const room = new Int32Array(n + 1);
  const at = new Int32Array(n);
  for (let v = n; v > 1; v--) size[up[v]] += size[v];
  for (let v = 1; v <= n; v++) {
    if (v > 1) {
      place[v] = room[up[v]];
      room[up[v]] += size[v];
    }
    room[v] = place[v] + 1;
    at[place[v]] = v;
  }
  const never = -1000000000;
  // head[x][d]: the most coal on ways from place 0 to place x in at most d days. tail: from x to the end.
  const head = [];
  const tail = [];
  for (let x = 0; x <= n; x++) {
    head.push(new Int32Array(limit + 1).fill(x ? never : 0));
    tail.push(new Int32Array(limit + 1));
  }
  for (let x = 0; x < n; x++) {
    const v = at[x];
    const c = days[v];
    const a = coal[v];
    const from = head[x];
    const near = head[x + 1];
    const to = head[x + size[v]];
    for (let d = c; d <= limit; d++) if (from[d - c] + a > near[d]) near[d] = from[d - c] + a;
    for (let d = 0; d <= limit; d++) if (from[d] > to[d]) to[d] = from[d];
  }
  const yes = new Int32Array(n + 1).fill(-1);
  const skip = new Int32Array(n + 1);
  for (let x = n - 1; x >= 0; x--) {
    const v = at[x];
    const c = days[v];
    const a = coal[v];
    const from = head[x];
    const here = tail[x];
    const near = tail[x + 1];
    const far = tail[x + size[v]];
    let most = never;
    for (let d = 0; d <= limit; d++) if (from[d] + far[limit - d] > most) most = from[d] + far[limit - d];
    skip[v] = most;
    let best = -1;
    for (let d = 0; d + c <= limit; d++) {
      const total = from[d] + a + near[limit - c - d];
      if (total > best) best = total;
    }
    yes[v] = best;
    for (let d = 0; d <= limit; d++) {
      here[d] = far[d];
      if (d >= c && near[d - c] + a > here[d]) here[d] = near[d - c] + a;
    }
  }
  const answer = [];
  for (let v = 1; v <= n; v++) {
    if (v > 1 && skip[up[v]] > skip[v]) skip[v] = skip[up[v]];
    answer.push([yes[v], skip[v]]);
  }
  return answer;
}

const [n, limit] = data;
const days = [0, ...data.slice(2, n + 2)];
const coal = [0, ...data.slice(n + 2, 2 * n + 2)];
const up = [0, 0, ...data.slice(2 * n + 2)];
console.log(withAndWithout(n, limit, up, days, coal).map((pair) => pair.join(" ")).join("\n"));
