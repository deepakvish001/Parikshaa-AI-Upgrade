const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// to[i] for i = 1..n (to[0] is unused). k is a BigInt. Return [holder, different holders].
function afterPasses(to, s, k) {
  const first = new Int32Array(to.length).fill(-1);
  const order = [];
  let at = s;
  while (first[at] < 0) {
    first[at] = order.length;
    order.push(at);
    at = to[at];
  }
  if (k < BigInt(order.length)) return [order[Number(k)], Number(k) + 1];
  const start = first[at];
  const step = Number((k - BigInt(start)) % BigInt(order.length - start));
  return [order[start + step], order.length];
}

const s = Number(data[1]);
const k = BigInt(data[2]);
const to = [0, ...data.slice(3).map(Number)];
console.log(afterPasses(to, s, k).join(" "));
