const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// types[i] is the type of vehicle i + 1; a plan is [l, r, k]. Return [cap, vehicles through] for each plan.
function fairCaps(n, types, plans) {
  const STEP = 200;
  const q = plans.length;
  const width = Math.max(1, Math.floor((1.5 * n) / Math.sqrt(q)));
  const order = new Float64Array(q);
  for (let x = 0; x < q; x++) {
    const block = Math.floor(plans[x][0] / width);
    const r = block % 2 === 1 ? n - plans[x][1] : plans[x][1];
    order[x] = (block * (n + 1) + r) * q + x;
  }
  order.sort();
  const kind = Int32Array.from(types);
  const amount = new Int32Array(n + 1), level = new Int32Array(n + STEP + 2);
  const part = new Int32Array(Math.floor(n / STEP) + 2);
  const add = (t) => {
    const f = ++amount[t];
    level[f]++;
    part[(f / STEP) | 0]++;
  };
  const drop = (t) => {
    const f = amount[t]--;
    level[f]--;
    part[(f / STEP) | 0]--;
  };
  const answers = new Array(q);
  let left = 1, right = 0;
  for (const code of order) {
    const x = code % q;
    const [l, r, k] = plans[x];
    while (left > l) add(kind[--left - 1]);
    while (right < r) add(kind[right++]);
    while (left < l) drop(kind[left++ - 1]);
    while (right > r) drop(kind[--right]);
    let room = k, b = 0;
    while (part[b] > 0 && part[b] <= room) room -= part[b++];
    let cap = Math.max(b * STEP - 1, 0);
    while (level[cap + 1] > 0 && level[cap + 1] <= room) room -= level[++cap];
    while (cap > 0 && level[cap] === 0) cap--;
    answers[x] = [cap, k - room];
  }
  return answers;
}

const [n, q] = data;
const types = data.slice(2, 2 + n);
const plans = [];
for (let x = 0, at = 2 + n; x < q; x++, at += 3) plans.push([data[at], data[at + 1], data[at + 2]]);
console.log(fairCaps(n, types, plans).map((a) => a.join(" ")).join("\n"));
