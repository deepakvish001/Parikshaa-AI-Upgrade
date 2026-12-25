const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// A small min-heap of [distance, row, column] triples.
function heapPush(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = item;
}

function heapPop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let child = 2 * i + 1;
    if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
    if (heap[child][0] >= last[0]) break;
    heap[i] = heap[child];
    i = child;
  }
  heap[i] = last;
  return top;
}

// grid has h strings of length w. Return the fewest cells rolled, or -1.
function fewestRoll(h, w, grid, sr, sc, tr, tc) {
  const dist = Array.from({ length: h }, () => new Array(w).fill(-1));
  const heap = [[0, sr, sc]];
  dist[sr][sc] = 0;
  const moves = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  while (heap.length > 0) {
    const [d, r, c] = heapPop(heap);
    if (d > dist[r][c]) continue;
    if (r === tr && c === tc) return d;
    for (const [dr, dc] of moves) {
      let nr = r, nc = c, nd = d;
      while (nr + dr >= 0 && nr + dr < h && nc + dc >= 0 && nc + dc < w && grid[nr + dr][nc + dc] === ".") {
        nr += dr;
        nc += dc;
        nd++;
      }
      if (dist[nr][nc] === -1 || nd < dist[nr][nc]) {
        dist[nr][nc] = nd;
        heapPush(heap, [nd, nr, nc]);
      }
    }
  }
  return -1;
}

const h = Number(data[0]);
const w = Number(data[1]);
const grid = data.slice(2, 2 + h);
const [sr, sc, tr, tc] = data.slice(2 + h).map(Number);
console.log(fewestRoll(h, w, grid, sr, sc, tr, tc));
