const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// t is a BigInt. Return [row, column, direction letter, turns as BigInt].
function robotReport(grid, t) {
  const R = grid.length, C = grid[0].length;
  const flat = grid.join("");
  let cell = flat.indexOf("S"), face = 1, side = 0;
  const seen = new Int32Array(R * C * 8).fill(-1);
  const states = [], turns = [0];
  let now = 0, key = 0;
  const limit = t > 10000000n ? Infinity : Number(t);
  const dr = [-1, 0, 1, 0], dc = [0, 1, 0, -1];
  while (true) {
    key = cell * 8 + face * 2 + side;
    if (now === limit || seen[key] >= 0) break;
    seen[key] = now;
    states.push(key);
    const nr = Math.floor(cell / C) + dr[face], nc = (cell % C) + dc[face];
    let made = turns[now];
    if (nr < 0 || nr >= R || nc < 0 || nc >= C || flat[nr * C + nc] === "#") {
      face = (face + (side === 0 ? 1 : 3)) % 4;
      side ^= 1;
      made++;
    } else {
      cell = nr * C + nc;
      if (flat[cell] === "*") side ^= 1;
    }
    turns.push(made);
    now++;
  }
  let total = BigInt(turns[now]);
  if (BigInt(now) < t) {
    const first = seen[key], len = BigInt(now - first);
    const rounds = (t - BigInt(first)) / len, rest = Number((t - BigInt(first)) % len);
    total = BigInt(turns[first + rest]) + rounds * BigInt(turns[now] - turns[first]);
    key = states[first + rest];
  }
  cell = Math.floor(key / 8);
  return [Math.floor(cell / C) + 1, (cell % C) + 1, "NESW"[Math.floor((key % 8) / 2)], total];
}

const R = Number(data[0]);
const t = BigInt(data[2]);
console.log(robotReport(data.slice(3, 3 + R), t).join(" "));
