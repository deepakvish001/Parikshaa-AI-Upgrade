const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// weight[i], nxt[i] belong to crate i (index 0 unused). Return the crate numbers.
function flipLoads(n, limit, head, weight, nxt) {
  const out = [];
  const load = [];
  let total = 0;
  for (let node = head; node !== 0; node = nxt[node]) {
    load.push(node);
    total += weight[node];
    if (total >= limit) {
      while (load.length > 0) out.push(load.pop());
      total = 0;
    }
  }
  for (const crate of load) out.push(crate);
  return out;
}

const n = data[0];
const weight = [0, ...data.slice(3, 3 + n)];
const nxt = [0, ...data.slice(3 + n)];
console.log(flipLoads(n, data[1], data[2], weight, nxt).join(" "));
