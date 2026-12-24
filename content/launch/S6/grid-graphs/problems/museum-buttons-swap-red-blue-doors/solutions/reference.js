const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows holds n strings. Return the fewest steps, or -1.
function fewestSteps(rows) {
  const n = rows.length, m = rows[0].length;
  const cells = rows.join("");
  const dist = new Int32Array(2 * n * m).fill(-1);
  const queue = [2 * cells.indexOf("S")];
  dist[queue[0]] = 0;
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head];
    const v = Math.floor(state / 2), swapped = state % 2;
    if (cells[v] === "E") return dist[state];
    const r = Math.floor(v / m), c = v % m;
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (a < 0 || a >= n || b < 0 || b >= m) continue;
      const u = a * m + b;
      const ch = cells[u];
      if (ch === "#" || (ch === "R" && swapped) || (ch === "B" && !swapped)) continue;
      const nxt = 2 * u + (swapped ^ (ch === "*" ? 1 : 0));
      if (dist[nxt] < 0) {
        dist[nxt] = dist[state] + 1;
        queue.push(nxt);
      }
    }
  }
  return -1;
}

const n = Number(data[0]);
console.log(fewestSteps(data.slice(2, 2 + n)));
