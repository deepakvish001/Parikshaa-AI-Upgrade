const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows[i][j] is '1' when room i+1 lists room j+1. Return [doubtful pairs, room].
function registerCheck(n, rows) {
  const times = new Array(n + 1).fill(0);
  let total = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (rows[i][j] !== rows[j][i]) {
        total++;
        times[i + 1]++;
        times[j + 1]++;
      }
    }
  }
  let room = 0;
  for (let r = 1; r <= n; r++) if (times[r] > times[room]) room = r;
  return [total, room];
}

const n = Number(data[0]);
console.log(registerCheck(n, data.slice(1)).join(" "));
