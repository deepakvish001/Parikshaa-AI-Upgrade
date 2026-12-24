const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function joinTables(x, y) {
  const v = y.length;
  return x.map((row) => {
    const out = new Array(v).fill(Infinity);
    for (let m = 0; m < v; m++) {
      if (row[m] === Infinity) continue;
      for (let j = 0; j < v; j++) if (row[m] + y[m][j] < out[j]) out[j] = row[m] + y[m][j];
    }
    return out;
  });
}

function cheapestTaps(v, buttons, k) {
  let step = Array.from({ length: v }, () => new Array(v).fill(Infinity));
  for (const [a, b, c] of buttons) step[a - 1][b - 1] = Math.min(step[a - 1][b - 1], c);
  let reach = [new Array(v).fill(Infinity)];
  reach[0][0] = 0;
  while (k > 0) {
    if (k & 1) reach = joinTables(reach, step);
    step = joinTables(step, step);
    k >>= 1;
  }
  return reach[0][v - 1] === Infinity ? -1 : reach[0][v - 1];
}

const [v, e, k] = data;
const buttons = [];
for (let i = 0; i < e; i++) buttons.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(String(cheapestTaps(v, buttons, k)));
