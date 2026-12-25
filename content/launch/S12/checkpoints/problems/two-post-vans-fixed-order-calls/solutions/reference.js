const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x lists the calls in order. Return the smallest total cost.
function cheapestTrips(p, q, s, t, x) {
  const spots = [...new Set([...x, s, t])].sort((u, v) => u - v);
  const size = spots.length;
  const index = new Map(spots.map((v, i) => [v, i + 1]));
  const side = (w) => ({ w, add: 0, low: Infinity, left: new Float64Array(size + 1).fill(Infinity), right: new Float64Array(size + 1).fill(Infinity) });
  const put = (d, y, value) => {
    const k = index.get(y);
    for (let i = k; i <= size; i += i & -i) d.left[i] = Math.min(d.left[i], value - d.w * y);
    for (let i = size + 1 - k; i <= size; i += i & -i) d.right[i] = Math.min(d.right[i], value + d.w * y);
    d.low = Math.min(d.low, value);
  };
  const ask = (d, at) => {
    const k = index.get(at);
    let a = Infinity, b = Infinity;
    for (let i = k; i > 0; i &= i - 1) a = Math.min(a, d.left[i]);
    for (let i = size + 1 - k; i > 0; i &= i - 1) b = Math.min(b, d.right[i]);
    return Math.min(a + d.w * at, b - d.w * at) + d.add;
  };
  const a = side(q), b = side(p);
  let r = x[0];
  put(a, t, p * Math.abs(r - s));
  put(b, s, q * Math.abs(r - t));
  for (let i = 1; i < x.length; i++) {
    const at = x[i];
    const newA = ask(b, at), newB = ask(a, at);
    a.add += p * Math.abs(at - r);
    b.add += q * Math.abs(at - r);
    put(a, r, newA - a.add);
    put(b, r, newB - b.add);
    r = at;
  }
  return Math.min(a.low + a.add, b.low + b.add);
}

const [n, p, q, s, t] = data;
console.log(String(cheapestTrips(p, q, s, t, data.slice(5, 5 + n))));
