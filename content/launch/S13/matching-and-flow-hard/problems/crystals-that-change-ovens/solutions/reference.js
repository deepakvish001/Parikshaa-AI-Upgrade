const lines = require("fs").readFileSync(0, "utf8").split("\n");

function heapPush(h, x) {
  let i = h.length;
  h.push(x);
  while (i > 0) {
    const up = (i - 1) >> 1;
    if (h[up] <= x) break;
    h[i] = h[up];
    i = up;
  }
  h[i] = x;
}

function heapPop(h) {
  const x = h.pop();
  if (h.length === 0) return;
  let i = 0;
  for (;;) {
    let c = 2 * i + 1;
    if (c >= h.length) break;
    if (c + 1 < h.length && h[c + 1] < h[c]) c++;
    if (h[c] >= x) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = x;
}

// events: [1, s, c1, ..., cm] or [2, j]. Return the array of prices after each event.
function ovenCosts(m, places, events) {
  const BASE = 2 ** 30;
  const SHIFT = 32768;
  const spots = m + 1; // spot 0 is the shelf
  const room = [Infinity, ...places];
  const prices = [];
  const at = [];
  const heaps = Array.from({ length: spots }, () => Array.from({ length: spots }, () => []));
  let total = 0;
  const answer = [];
  for (const event of events) {
    const moves = [];
    for (let x = 0; x < spots; x++) {
      for (let y = 0; y < spots; y++) {
        const h = heaps[x][y];
        while (h.length > 0 && at[h[0] % SHIFT] !== x) heapPop(h);
        if (h.length > 0) moves.push([Math.floor(h[0] / SHIFT) - BASE, x, y, h[0] % SHIFT]);
      }
    }
    let who = -1;
    let dist = new Array(spots).fill(0);
    if (event[0] === 1) {
      who = at.length;
      dist = event.slice(1);
      prices.push(event.slice(1));
      at.push(-1);
    } else {
      room[event[1]]++;
    }
    const came = new Array(spots).fill(null);
    let changed = true;
    while (changed) {
      changed = false;
      for (const move of moves) {
        const d = dist[move[1]] + move[0];
        if (d < dist[move[2]]) {
          dist[move[2]] = d;
          came[move[2]] = move;
          changed = true;
        }
      }
    }
    let target = who >= 0 ? 0 : event[1];
    if (who >= 0) {
      for (let x = 1; x < spots; x++) if (room[x] > 0 && dist[x] < dist[target]) target = x;
    }
    total += dist[target];
    const chain = [];
    let y = target;
    while (came[y] !== null) {
      chain.push([came[y][3], y]);
      y = came[y][1];
    }
    room[target]--;
    if (who >= 0) chain.push([who, y]);
    else room[y]++;
    for (const [c, spot] of chain) {
      at[c] = spot;
      for (let z = 0; z < spots; z++) {
        if (z !== spot) heapPush(heaps[spot][z], (prices[c][z] - prices[c][spot] + BASE) * SHIFT + c);
      }
    }
    answer.push(total);
  }
  return answer;
}

const [m, q] = lines[0].split(" ").map(Number);
const places = lines[1].split(" ").map(Number);
const events = [];
for (let i = 0; i < q; i++) events.push(lines[2 + i].split(" ").map(Number));
console.log(ovenCosts(m, places, events).join("\n"));
