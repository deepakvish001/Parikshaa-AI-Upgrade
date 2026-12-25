const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boss[i] is the boss of tower i for i = 2..n. events holds [kind, v] or [kind, v, x].
function alertedFlights(n, boss, flights, events) {
  const size = new Array(n + 1).fill(1), start = new Array(n + 1).fill(0);
  const room = new Array(n + 1).fill(0), on = new Array(n + 1).fill(0);
  for (let i = n; i > 1; i--) size[boss[i]] += size[i];
  room[1] = 1;
  for (let i = 2; i <= n; i++) {
    const p = boss[i];
    start[i] = room[p];
    room[p] += size[i];
    room[i] = start[i] + 1;
  }
  let base = 1;
  while (base < n) base *= 2;
  const total = new Array(2 * base).fill(0), seen = new Array(2 * base).fill(0), cover = new Array(2 * base).fill(0);
  for (let i = 1; i <= n; i++) total[base + start[i]] = flights[i - 1];
  for (let x = base - 1; x > 0; x--) total[x] = total[2 * x] + total[2 * x + 1];
  const pull = (x) => {
    seen[x] = cover[x] ? total[x] : x < base ? seen[2 * x] + seen[2 * x + 1] : 0;
  };
  const add = (low, high, step) => {
    let a = low + base, b = high + base, left = a, right = b - 1;
    for (; a < b; a >>= 1, b >>= 1) {
      if (a & 1) {
        cover[a] += step;
        pull(a);
        a++;
      }
      if (b & 1) {
        --b;
        cover[b] += step;
        pull(b);
      }
    }
    for (left >>= 1; left; left >>= 1) pull(left);
    for (right >>= 1; right; right >>= 1) pull(right);
  };
  return events.map(([kind, v, value]) => {
    if (kind === 1) {
      on[v] ^= 1;
      add(start[v], start[v] + size[v], on[v] ? 1 : -1);
    } else {
      const x = base + start[v];
      const delta = value - total[x];
      for (let y = x; y; y >>= 1) total[y] += delta;
      for (let y = x; y; y >>= 1) pull(y);
    }
    return seen[1];
  });
}

let at = 0;
const n = data[at++], q = data[at++];
const boss = [0, 0];
for (let i = 2; i <= n; i++) boss.push(data[at++]);
const flights = data.slice(at, at + n);
at += n;
const events = [];
for (let i = 0; i < q; i++) {
  const kind = data[at++], v = data[at++];
  events.push(kind === 2 ? [kind, v, data[at++]] : [kind, v]);
}
console.log(alertedFlights(n, boss, flights, events).join("\n"));
