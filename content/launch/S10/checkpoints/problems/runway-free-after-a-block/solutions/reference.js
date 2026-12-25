const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a and p belong to flights 1..n; each op is [kind, x, y, z]. Return the answers of kind 2.
function runwayFree(a, p, ops) {
  const n = a.length;
  let size = 1;
  while (size < n) size *= 2;
  const total = new Array(2 * size).fill(0), done = new Array(2 * size).fill(0);
  const join = (node) => {
    total[node] = total[2 * node] + total[2 * node + 1];
    done[node] = Math.max(done[2 * node] + total[2 * node + 1], done[2 * node + 1]);
  };
  for (let i = 0; i < n; i++) {
    total[size + i] = p[i];
    done[size + i] = a[i] + p[i];
  }
  for (let node = size - 1; node > 0; node--) join(node);
  const answers = [];
  for (const [kind, x, y, z] of ops) {
    if (kind === 1) {
      let node = size + x - 1;
      total[node] = z;
      done[node] = y + z;
      for (node >>= 1; node > 0; node >>= 1) join(node);
    } else {
      const front = [], back = [];
      for (let low = x - 1 + size, high = y + size; low < high; low >>= 1, high >>= 1) {
        if (low & 1) front.push(low++);
        if (high & 1) back.push(--high);
      }
      let free = z;
      for (const node of front.concat(back.reverse())) free = Math.max(free + total[node], done[node]);
      answers.push(free);
    }
  }
  return answers;
}

const n = data[0], q = data[1];
const a = [], p = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  p.push(data[3 + 2 * i]);
}
const ops = [];
for (let k = 0; k < q; k++) ops.push(data.slice(2 + 2 * n + 4 * k, 6 + 2 * n + 4 * k));
console.log(runwayFree(a, p, ops).join("\n"));
