const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is the point before point i, for i = 2..n. Return the number as decimal text.
function smallestCrowd(n, parent) {
  const ways = new Int32Array(n + 1);
  const head = new Int32Array(n + 1);
  const nextKid = new Int32Array(n + 1);
  for (let v = 2; v <= n; v++) {
    ways[parent[v]]++;
    nextKid[v] = head[parent[v]];
    head[parent[v]] = v;
  }
  const least = new Int32Array(n + 1);
  for (let p = 2; p <= n; p++) {
    if (least[p]) continue;
    for (let m = p; m <= n; m += p) if (!least[m]) least[m] = p;
  }
  const used = new Int32Array(n + 1);
  const best = new Int32Array(n + 1);
  const todo = [1];
  while (todo.length) {
    const item = todo.pop();
    const leaving = item < 0;
    const v = Math.abs(item);
    for (let c = ways[v]; c > 1; c /= least[c]) {
      const p = least[c];
      used[p] += leaving ? -1 : 1;
      best[p] = Math.max(best[p], used[p]);
    }
    if (!leaving) {
      todo.push(-v);
      for (let k = head[v]; k; k = nextKid[k]) todo.push(k);
    }
  }
  let answer = 1n;
  let chunk = 1;
  for (let p = 2; p <= n; p++) {
    for (let i = 0; i < best[p]; i++) {
      if (chunk * p > 1e9) {
        answer *= BigInt(chunk);
        chunk = 1;
      }
      chunk *= p;
    }
  }
  return String(answer * BigInt(chunk));
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
console.log(smallestCrowd(n, parent));
