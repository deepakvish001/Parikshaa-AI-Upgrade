const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and length[i] describe the lane above junction i, for i = 2..n
function shortestRide(n, parent, length, drops) {
  const need = new Uint8Array(n + 1);
  const depth = new Array(n + 1).fill(0);
  for (let i = 2; i <= n; i++) depth[i] = depth[parent[i]] + length[i];
  let far = 0, lanes = 0;
  for (const x of drops) {
    need[x] = 1;
    far = Math.max(far, depth[x]);
  }
  for (let i = n; i >= 2; i--) {
    if (need[i]) {
      need[parent[i]] = 1;
      lanes += length[i];
    }
  }
  return 2 * lanes - far;
}

const [n, k] = data;
const parent = [0, 0], length = [0, 0];
for (let i = 2; i <= n; i++) {
  parent.push(data[2 * i - 2]);
  length.push(data[2 * i - 1]);
}
console.log(shortestRide(n, parent, length, data.slice(2 * n, 2 * n + k)));
