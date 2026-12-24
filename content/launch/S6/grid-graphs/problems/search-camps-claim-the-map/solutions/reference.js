const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// camps[i] = [row, column, start], rows and columns from 1. Return the count of each camp.
function claimedSquares(rows, camps) {
  const n = rows.length, m = rows[0].length, k = camps.length;
  const cells = rows.join("");
  const order = camps.map((_, i) => i).sort((x, y) => camps[x][2] - camps[y][2]);
  const owner = new Int32Array(n * m);
  const when = new Float64Array(n * m).fill(-1);
  let frontier = [], fresh = [], clock = 0, nxt = 0;
  const reach = (u, who) => {
    if (when[u] < 0) {
      when[u] = clock;
      owner[u] = who;
      fresh.push(u);
    } else if (when[u] === clock && who < owner[u]) {
      owner[u] = who;
    }
  };
  while (frontier.length || nxt < k) {
    if (!frontier.length) clock = Math.max(clock, camps[order[nxt]][2]);
    else clock++;
    fresh = [];
    for (const v of frontier) {
      const r = Math.floor(v / m), c = v % m;
      for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (a >= 0 && a < n && b >= 0 && b < m && cells[a * m + b] === ".") reach(a * m + b, owner[v]);
      }
    }
    while (nxt < k && camps[order[nxt]][2] === clock) {
      const i = order[nxt++];
      reach((camps[i][0] - 1) * m + camps[i][1] - 1, i + 1);
    }
    frontier = fresh;
  }
  const result = new Array(k).fill(0);
  for (const who of owner) if (who) result[who - 1]++;
  return result;
}

const n = Number(data[0]), k = Number(data[2]);
const rest = data.slice(3 + n).map(Number);
const camps = Array.from({ length: k }, (_, i) => rest.slice(3 * i, 3 * i + 3));
console.log(claimedSquares(data.slice(3, 3 + n), camps).join(" "));
