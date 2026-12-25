const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// corridors[i] = [u, v] is corridor i + 1; times holds BigInt values. Return the corridor of each move in times.
function signboardWalk(n, corridors, times) {
  const m = corridors.length;
  const exits = Array.from({ length: n + 1 }, () => []);
  const head = new Int32Array(m + 1);
  corridors.forEach(([u, v], i) => {
    exits[u].push(i + 1);
    head[i + 1] = v;
  });
  const board = new Int32Array(n + 1);
  const last = new Int32Array(m + 1).fill(-1);
  const moves = [];
  let door = 1, first = 0, step = 0;
  while (step - first < m) {
    const at = board[door];
    const c = exits[door][at];
    board[door] = at + 1 < exits[door].length ? at + 1 : 0;
    if (last[c] >= first) first = last[c] + 1;
    last[c] = step;
    moves.push(c);
    door = head[c];
    step++;
  }
  return times.map((t) => {
    let i = t - 1n;
    if (i >= BigInt(step)) i = BigInt(first) + ((i - BigInt(first)) % BigInt(m));
    return moves[Number(i)];
  });
}

const n = Number(data[0]);
const m = Number(data[1]);
const corridors = [];
for (let i = 0; i < m; i++) corridors.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(signboardWalk(n, corridors, data.slice(3 + 2 * m).map((t) => BigInt(t))).join(" "));
