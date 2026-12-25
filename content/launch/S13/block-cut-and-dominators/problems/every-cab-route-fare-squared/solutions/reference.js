const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const M = 998244353;

// a * b modulo M without passing 2^53
function mul(a, b) {
  return (((a * (b >>> 15)) % M) * 32768 + a * (b & 32767)) % M;
}

// a group is [count, sum of lengths, sum of squares]
function shift(g, d) {
  const dc = mul(d, g[0]);
  return [g[0], (g[1] + dc) % M, (g[2] + 2 * mul(d, g[1]) + mul(d, dc)) % M];
}

function plus(a, b) {
  return [(a[0] + b[0]) % M, (a[1] + b[1]) % M, (a[2] + b[2]) % M];
}

// sum of (x + y)^2 for every x in one group and every y in the other
function glue(a, b) {
  return (mul(a[2], b[0]) + 2 * mul(a[1], b[1]) + mul(a[0], b[2])) % M;
}

// roads holds [u, v, w]. Return the sum modulo 998244353.
function totalFare(n, roads) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const up = new Int32Array(n + 1), above = new Int32Array(n + 1);
  const when = new Int32Array(n + 1), pos = new Int32Array(n + 1);
  const order = [1], stack = [1];
  when[1] = 1;
  while (stack.length) {
    const v = stack[stack.length - 1];
    if (pos[v] === near[v].length) {
      stack.pop();
      continue;
    }
    const [x, w] = near[v][pos[v]++];
    if (when[x]) continue;
    order.push(x);
    when[x] = order.length;
    up[x] = v;
    above[x] = w;
    stack.push(x);
  }
  const group = Array.from({ length: n + 1 }, () => [1, 0, 0]); // the routes going down
  const onRing = new Uint8Array(n + 1); // is the road to the parent on a ring?
  for (let x = 1; x <= n; x++) {
    for (const [v] of near[x]) {
      // the road x-v closes a ring when v is above x and is not its parent
      if (when[v] < when[x] && v !== up[x]) for (let y = x; y !== v; y = up[y]) onRing[y] = 1;
    }
  }
  let total = 0;
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i], parts = [];
    for (const [x, w] of near[v]) {
      if (when[x] < when[v] || up[x] === v) continue;
      let all = w, p = w; // a ring whose top is v and whose last crossing is x
      for (let y = x; y !== v; y = up[y]) all += above[y];
      let part = [0, 0, 0], back = part, ahead = part;
      for (let y = x; y !== v; y = up[y]) {
        const one = shift(group[y], p), two = shift(group[y], all - p);
        total += glue(back, one) + glue(ahead, two);
        back = plus(back, shift(group[y], M - p));
        ahead = plus(ahead, one);
        part = plus(part, plus(one, two));
        p += above[y];
      }
      parts.push(part);
    }
    for (const [x, w] of near[v]) if (up[x] === v && !onRing[x]) parts.push(shift(group[x], w));
    for (const part of parts) {
      total += glue(group[v], part);
      group[v] = plus(group[v], part);
    }
    total %= M;
  }
  return total;
}

const roads = [];
for (let i = 2; i + 2 < data.length; i += 3) roads.push([data[i], data[i + 1], data[i + 2]]);
console.log(totalFare(data[0], roads));
