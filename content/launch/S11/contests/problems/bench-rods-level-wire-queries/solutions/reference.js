const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [number of wires, sum of lengths] for each question.
function wireQueries(h, asks) {
  const n = h.length;
  let size = 1;
  while (size < n) size *= 2;
  const nodes = [];
  const sums = [];
  for (let v = 0; v < 2 * size; v++) nodes.push([]);
  const st = [];
  for (let j = 0; j < n; j++) {
    const here = nodes[size + j];
    while (st.length && h[st[st.length - 1]] < h[j]) here.push(st.pop());
    if (st.length) {
      here.push(st[st.length - 1]);
      if (h[st[st.length - 1]] === h[j]) st.pop();
    }
    nodes[size + j] = here.reverse().map((i) => i * 131072 + (j - i));
    st.push(j);
  }
  for (let v = 2 * size - 1; v > 0; v--) {
    if (v < size) {
      const a = nodes[2 * v];
      const b = nodes[2 * v + 1];
      const out = new Array(a.length + b.length);
      for (let k = 0, i = 0, j = 0; k < out.length; k++) {
        out[k] = j >= b.length || (i < a.length && a[i] < b[j]) ? a[i++] : b[j++];
      }
      nodes[v] = out;
    }
    const sum = [0];
    for (const key of nodes[v]) sum.push(sum[sum.length - 1] + (key % 131072));
    sums[v] = sum;
  }
  const result = [];
  let last = 0;
  let wires = 0;
  let total = 0;
  let low = 0;
  const take = (v) => {
    const keys = nodes[v];
    let lo = 0;
    let hi = keys.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (keys[mid] < low) lo = mid + 1;
      else hi = mid;
    }
    wires += keys.length - lo;
    total += sums[v][keys.length] - sums[v][lo];
  };
  for (const [x, y] of asks) {
    let l = (x + last) % n;
    let r = (y + last) % n;
    if (l > r) [l, r] = [r, l];
    low = l * 131072;
    wires = 0;
    total = 0;
    for (let a = l + size, b = r + size + 1; a < b; a >>= 1, b >>= 1) {
      if (a & 1) take(a++);
      if (b & 1) take(--b);
    }
    result.push([wires, total]);
    last = total;
  }
  return result;
}

function main() {
  const n = data[0];
  const q = data[1];
  const asks = [];
  for (let k = 0; k < q; k++) asks.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
  console.log(wireQueries(data.slice(2, 2 + n), asks).map((r) => r.join(" ")).join("\n"));
}
main();
