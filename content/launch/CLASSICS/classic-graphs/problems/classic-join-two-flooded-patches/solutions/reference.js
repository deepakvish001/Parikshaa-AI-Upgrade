const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid is an array of n strings of length m. Return the fewest cells to fill.
function minFill(n, m, grid) {
  const flat = grid.join("");
  const around = (cell) => {
    const c = cell % m;
    const r = (cell - c) / m;
    return [r > 0 ? cell - m : -1, r < n - 1 ? cell + m : -1, c > 0 ? cell - 1 : -1, c < m - 1 ? cell + 1 : -1];
  };
  const start = flat.indexOf("L");
  const seen = new Uint8Array(n * m);
  const queue = new Int32Array(n * m);
  let size = 0;
  seen[start] = 1;
  queue[size++] = start;
  for (let i = 0; i < size; i++) {
    for (const to of around(queue[i])) {
      if (to >= 0 && flat[to] === "L" && !seen[to]) {
        seen[to] = 1;
        queue[size++] = to;
      }
    }
  }
  let head = 0;
  let steps = 0;
  while (head < size) {
    const end = size;
    for (; head < end; head++) {
      for (const to of around(queue[head])) {
        if (to >= 0 && !seen[to]) {
          if (flat[to] === "L") return steps;
          seen[to] = 1;
          queue[size++] = to;
        }
      }
    }
    steps++;
  }
  return steps;
}

const n = Number(data[0]);
const m = Number(data[1]);
console.log(minFill(n, m, data.slice(2, 2 + n)));
