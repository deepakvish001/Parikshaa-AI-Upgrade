const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] for i = 1..n. Return the largest number of transformers on loops.
function mostOnLoops(n, k, to) {
  const waiting = new Int32Array(n + 1);
  const down = new Int32Array(n + 1);
  const outside = new Uint8Array(n + 1);
  const order = [];
  const chains = [];
  for (let i = 1; i <= n; i++) waiting[to[i]]++;
  for (let i = 1; i <= n; i++) if (waiting[i] === 0) order.push(i);
  for (let head = 0; head < order.length; head++) {
    const w = to[order[head]];
    if (--waiting[w] === 0) order.push(w);
  }
  for (const v of order) outside[v] = 1;
  for (const v of order) {
    const length = down[v] + 1;
    const w = to[v];
    if (outside[w] && length > down[w]) {
      if (down[w]) chains.push(down[w]);
      down[w] = length;
    } else {
      chains.push(length);
    }
  }
  chains.sort((a, b) => b - a);
  let total = n - order.length;
  for (let i = 0; i < chains.length && i < k; i++) total += chains[i];
  return total;
}

const n = data[0];
const k = data[1];
const to = [0, ...data.slice(2)];
console.log(mostOnLoops(n, k, to));
