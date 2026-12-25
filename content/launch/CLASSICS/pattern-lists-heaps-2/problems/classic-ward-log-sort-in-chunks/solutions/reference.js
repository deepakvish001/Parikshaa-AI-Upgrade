const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Sort lines (an Int32Array) in place. Return the number of merge passes.
function externalSort(lines, m, f) {
  const n = lines.length;
  for (let i = 0; i < n; i += m) lines.subarray(i, Math.min(n, i + m)).sort();
  let src = lines.slice();
  let out = new Int32Array(n);
  let passes = 0;
  for (let len = m; len < n; len *= f) {
    for (let start = 0; start < n; start += len * f) {
      const stop = Math.min(n, start + len * f);
      const heap = [];
      const pos = [];
      const end = [];
      const key = (i) => src[pos[heap[i]]];
      let size = 0;
      const sink = (i) => {
        while (2 * i + 1 < size) {
          let child = 2 * i + 1;
          if (child + 1 < size && key(child + 1) < key(child)) child++;
          if (key(i) <= key(child)) break;
          const t = heap[i];
          heap[i] = heap[child];
          heap[child] = t;
          i = child;
        }
      };
      for (let i = start; i < stop; i += len) {
        pos.push(i);
        end.push(Math.min(stop, i + len));
        heap.push(size++);
      }
      for (let i = (size >> 1) - 1; i >= 0; i--) sink(i);
      let at = start;
      while (size > 0) {
        const run = heap[0];
        out[at++] = src[pos[run]++];
        if (pos[run] === end[run]) heap[0] = heap[--size];
        sink(0);
      }
    }
    const swap = src;
    src = out;
    out = swap;
    passes++;
  }
  lines.set(src);
  return passes;
}

const [n, m, f] = data;
const lines = Int32Array.from(data.slice(3, 3 + n));
console.log(externalSort(lines, m, f));
console.log(lines.join(" "));
