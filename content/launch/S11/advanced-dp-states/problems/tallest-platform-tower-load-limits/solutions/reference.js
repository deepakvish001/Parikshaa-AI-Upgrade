const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// weight w[i], load limit c[i], height h[i]. Return the greatest tower height.
function tallestStack(n, w, c, h) {
  const order = [...Array(n).keys()].sort((x, y) => w[x] + c[x] - (w[y] + c[y]));
  let total = h.reduce((s, x) => s + x, 0);
  const light = new Array(total + 1).fill(Infinity);
  light[0] = 0;
  let reach = 0;
  for (const i of order) {
    for (let height = reach; height >= 0; height--) {
      const v = light[height];
      if (v <= c[i]) light[height + h[i]] = Math.min(light[height + h[i]], v + w[i]);
    }
    reach += h[i];
  }
  while (light[total] === Infinity) total--;
  return total;
}

const n = data[0];
const w = [], c = [], h = [];
for (let i = 0; i < n; i++) {
  w.push(data[1 + 3 * i]);
  c.push(data[2 + 3 * i]);
  h.push(data[3 + 3 * i]);
}
console.log(tallestStack(n, w, c, h));
