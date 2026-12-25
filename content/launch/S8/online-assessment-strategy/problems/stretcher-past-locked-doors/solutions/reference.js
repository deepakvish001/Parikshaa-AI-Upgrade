const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [doors, moves], or [-1, -1] when T cannot be reached.
function stretcherRoute(grid) {
  const r = grid.length, c = grid[0].length, big = 1000000;
  const cells = grid.join("");
  const best = new Array(r * c).fill(Infinity);
  const heap = [];
  const push = (cost, at) => {
    let i = heap.length;
    heap.push(null);
    while (i > 0 && heap[(i - 1) >> 1][0] > cost) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = [cost, at];
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let s = 2 * i + 1;
        if (s + 1 < heap.length && heap[s + 1][0] < heap[s][0]) s++;
        if (heap[s][0] >= last[0]) break;
        heap[i] = heap[s];
        i = s;
      }
      heap[i] = last;
    }
    return top;
  };
  const start = cells.indexOf("S");
  best[start] = 0;
  push(0, start);
  while (heap.length) {
    const [cost, at] = pop();
    if (cost > best[at]) continue;
    if (cells[at] === "T") return [Math.floor(cost / big), cost % big];
    const row = Math.floor(at / c), col = at % c;
    for (const [a, b] of [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]]) {
      if (a < 0 || a >= r || b < 0 || b >= c || cells[a * c + b] === "#") continue;
      const to = a * c + b;
      const add = cost + 1 + (cells[to] === "D" ? big : 0);
      if (add < best[to]) {
        best[to] = add;
        push(add, to);
      }
    }
  }
  return [-1, -1];
}

const [doors, moves] = stretcherRoute(data.slice(2));
console.log(doors < 0 ? "-1" : doors + " " + moves);
