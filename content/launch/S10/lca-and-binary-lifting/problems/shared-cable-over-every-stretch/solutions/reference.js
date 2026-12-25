const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] describe the line above pole i (i = 2..n). Return the sum as a BigInt.
function commonCableSum(n, parent, length, route) {
  const depth = new Int32Array(n + 1);
  const far = new Array(n + 1).fill(0);
  const up = [new Int32Array(n + 1).fill(1)];
  for (let i = 2; i <= n; i++) {
    depth[i] = depth[parent[i]] + 1;
    far[i] = far[parent[i]] + length[i];
    up[0][i] = parent[i];
  }
  for (let k = 1; k < 17; k++) {
    const jump = up[k - 1];
    up.push(jump.map((p) => jump[p]));
  }
  const meet = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    const gap = depth[a] - depth[b];
    for (let k = 0; k < 17; k++) if ((gap >> k) & 1) a = up[k][a];
    if (a === b) return a;
    for (let k = 16; k >= 0; k--)
      if (up[k][a] !== up[k][b]) {
        a = up[k][a];
        b = up[k][b];
      }
    return up[0][a];
  };
  let total = 0n;
  for (const x of route) total += BigInt(far[x]);
  const stack = [];
  let running = 0;
  for (let j = 1; j < route.length; j++) {
    const value = far[meet(route[j - 1], route[j])];
    let width = 1;
    while (stack.length && stack[stack.length - 1][0] >= value) {
      const [old, many] = stack.pop();
      running -= old * many;
      width += many;
    }
    stack.push([value, width]);
    running += value * width;
    total += BigInt(running);
  }
  return total;
}

const n = data[0];
const m = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const length = [0, 0, ...data.slice(n + 1, 2 * n)];
const route = data.slice(data.length - m);
console.log(commonCableSum(n, parent, length, route).toString());
