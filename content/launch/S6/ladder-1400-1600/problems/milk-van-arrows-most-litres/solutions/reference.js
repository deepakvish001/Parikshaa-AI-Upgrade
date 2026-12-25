const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[i] and milk[i] belong to village i, for i = 1..n. Return [village, litres].
function bestStart(n, nxt, milk) {
  const into = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) into[nxt[i]]++;
  const order = [];
  for (let i = 1; i <= n; i++) if (into[i] === 0) order.push(i);
  for (let k = 0; k < order.length; k++) {
    const b = nxt[order[k]];
    if (--into[b] === 0) order.push(b);
  }
  const total = new Array(n + 1).fill(0);
  for (let s = 1; s <= n; s++) {
    if (into[s] <= 0) continue;
    const loop = [];
    let at = s, whole = 0;
    while (into[at] > 0) {
      into[at] = 0;
      loop.push(at);
      whole += milk[at];
      at = nxt[at];
    }
    for (const v of loop) total[v] = whole;
  }
  for (let k = order.length - 1; k >= 0; k--) total[order[k]] = milk[order[k]] + total[nxt[order[k]]];
  let best = 1;
  for (let i = 2; i <= n; i++) if (total[i] > total[best]) best = i;
  return [best, total[best]];
}

const n = data[0];
const nxt = [0, ...data.slice(1, n + 1)];
const milk = [0, ...data.slice(n + 1)];
console.log(bestStart(n, nxt, milk).join(" "));
