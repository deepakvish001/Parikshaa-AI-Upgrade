const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows holds n strings of . and o. Return the number of hoards with at least k coins.
function bigHoards(rows, k) {
  const n = rows.length, m = rows[0].length;
  const coin = new Uint8Array(n * m);
  for (let v = 0; v < n * m; v++) coin[v] = rows[Math.floor(v / m)][v % m] === "o" ? 1 : 0;
  let answer = 0;
  for (let start = 0; start < n * m; start++) {
    if (!coin[start]) continue;
    coin[start] = 0;
    const todo = [start];
    let found = 0;
    while (todo.length) {
      const v = todo.pop();
      found++;
      const r = Math.floor(v / m), c = v % m;
      for (let a = r - 1; a <= r + 1; a++) {
        for (let b = c - 1; b <= c + 1; b++) {
          if (a >= 0 && a < n && b >= 0 && b < m && coin[a * m + b]) {
            coin[a * m + b] = 0;
            todo.push(a * m + b);
          }
        }
      }
    }
    if (found >= k) answer++;
  }
  return answer;
}

const n = Number(data[0]), k = Number(data[2]);
console.log(bigHoards(data.slice(3, 3 + n), k));
