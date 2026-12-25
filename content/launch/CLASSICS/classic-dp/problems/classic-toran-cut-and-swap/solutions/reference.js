const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function canRetie(s, t) {
  const n = s.length;
  const ok = [];
  for (let size = 0; size <= n; size++) {
    ok.push([]);
    for (let i = 0; i < n; i++) ok[size].push(new Array(n).fill(false));
  }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) ok[1][i][j] = s[i] === t[j];
  for (let size = 2; size <= n; size++)
    for (let i = 0; i + size <= n; i++)
      for (let j = 0; j + size <= n; j++) {
        let res = false;
        for (let k = 1; k < size && !res; k++) {
          const rest = size - k;
          res = (ok[k][i][j] && ok[rest][i + k][j + k]) || (ok[k][i][j + rest] && ok[rest][i + k][j]);
        }
        ok[size][i][j] = res;
      }
  return ok[n][0][0];
}

console.log(canRetie(data[0], data[1]) ? "YES" : "NO");
