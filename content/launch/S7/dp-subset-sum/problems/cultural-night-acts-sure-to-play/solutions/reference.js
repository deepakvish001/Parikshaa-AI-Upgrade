const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return null if no pick lasts t, else the acts that are in every pick.
function sureActs(n, t, d) {
  const before = [new Uint8Array(t + 1)];
  before[0][0] = 1;
  for (const x of d) {
    const row = before[before.length - 1].slice();
    for (let s = t; s >= x; s--) {
      if (row[s - x]) row[s] = 1;
    }
    before.push(row);
  }
  if (!before[n][t]) return null;
  const after = new Uint8Array(t + 1);
  after[0] = 1;
  const sure = [];
  for (let i = n - 1; i >= 0; i--) {
    let without = false;
    for (let a = 0; a <= t && !without; a++) without = before[i][a] === 1 && after[t - a] === 1;
    if (!without) sure.push(i + 1);
    for (let s = t; s >= d[i]; s--) {
      if (after[s - d[i]]) after[s] = 1;
    }
  }
  return sure.reverse();
}

const sure = sureActs(data[0], data[1], data.slice(2));
if (sure === null) {
  console.log(-1);
} else {
  console.log(sure.length);
  if (sure.length) console.log(sure.join(" "));
}
