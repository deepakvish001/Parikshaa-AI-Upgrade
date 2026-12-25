const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs holds the friendly pairs [u, v]. Return the smallest reachable row.
function bestLine(m, row, pairs) {
  const end = row.length;
  const friends = Array.from({ length: m + 1 }, (_, x) => Array.from({ length: m + 1 }, (_, y) => x === y));
  for (const [u, v] of pairs) friends[u][v] = friends[v][u] = true;
  const where = Array.from({ length: m + 1 }, () => []);
  for (let i = 0; i < end; i++) where[row[i]].push(i);
  const at = new Array(m + 1).fill(0);
  const head = where.map((w) => (w.length ? w[0] : end));
  const out = [];
  for (let step = 0; step < end; step++) {
    for (let x = 1; x <= m; x++) {
      if (head[x] === end) continue;
      let open = true;
      for (let y = 1; y <= m; y++) if (!friends[x][y] && head[y] < head[x]) open = false;
      if (open) {
        out.push(x);
        at[x]++;
        head[x] = at[x] < where[x].length ? where[x][at[x]] : end;
        break;
      }
    }
  }
  return out;
}

const n = data[0], m = data[1], k = data[2];
const pairs = [];
for (let i = 0; i < k; i++) pairs.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(bestLine(m, data.slice(3, 3 + n), pairs).join(" "));
