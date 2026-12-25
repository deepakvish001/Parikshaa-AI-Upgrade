const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// the number of pairs i < j with values[i] < values[j]
function risingPairs(values) {
  const sorted = Float64Array.from(values).sort();
  const n = values.length;
  const tree = new Int32Array(n + 1);
  let total = 0;
  for (const v of values) {
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < v) lo = mid + 1;
      else hi = mid;
    }
    for (let i = lo; i > 0; i &= i - 1) total += tree[i];
    for (let i = lo + 1; i <= n; i += i & -i) tree[i]++;
  }
  return total;
}

// Return [the number of moves (a BigInt), the list of the final numbers].
function lastCircle(a) {
  const n = a.length;
  const prefix = new Float64Array(n);
  let whole = 0;
  for (let i = 0; i < n; i++) prefix[i] = whole += a[i];
  const order = prefix.slice().sort();
  const rest = new Float64Array(n);
  let moves = -BigInt(risingPairs(prefix));
  let quotients = 0;
  for (let i = 0; i < n; i++) {
    const q = Math.floor(order[i] / whole);
    moves += BigInt(q) * BigInt(2 * i - n + 1);
    quotients += q;
    rest[i] = order[i] - q * whole;
  }
  moves += BigInt(risingPairs(rest));
  rest.sort();
  const result = [];
  let before = 0;
  for (let j = 0; j <= n; j++) {
    const t = j + quotients - 1;
    const q = Math.floor(t / n);
    const value = rest[t - q * n] + q * whole;
    if (j) result.push(value - before);
    before = value;
  }
  return [moves, result];
}

const [moves, result] = lastCircle(data.slice(1));
console.log(String(moves));
console.log(result.join(" "));
