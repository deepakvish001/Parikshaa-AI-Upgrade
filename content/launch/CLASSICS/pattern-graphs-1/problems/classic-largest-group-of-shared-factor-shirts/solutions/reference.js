const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function largestGroup(numbers) {
  let top = 1;
  for (const x of numbers) top = Math.max(top, x);
  const spf = new Int32Array(top + 1);
  const parent = new Int32Array(top + 1);
  for (let i = 0; i <= top; i++) parent[i] = i;
  for (let i = 2; i <= top; i++)
    if (spf[i] === 0)
      for (let j = i; j <= top; j += i)
        if (spf[j] === 0) spf[j] = i;
  const root = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const x of numbers) {
    let rest = x;
    while (rest > 1) {
      const p = spf[rest];
      const a = root(p);
      parent[a] = root(spf[x]);
      while (rest % p === 0) rest /= p;
    }
  }
  const players = new Int32Array(top + 1);
  let best = 1;
  for (const x of numbers) {
    if (x > 1) {
      const head = root(spf[x]);
      players[head]++;
      if (players[head] > best) best = players[head];
    }
  }
  return best;
}

const n = data[0];
console.log(largestGroup(data.slice(1, 1 + n)));
