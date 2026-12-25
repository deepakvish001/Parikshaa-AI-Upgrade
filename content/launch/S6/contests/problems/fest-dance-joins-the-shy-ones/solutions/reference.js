const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// ground is the list of rows. Return [dancers, last minute].
function danceFloor(ground) {
  const r = ground.length, c = ground[0].length, w = c + 2;
  const size = w * (r + 2);
  const need = new Int32Array(size), minute = new Int32Array(size), seen = new Int32Array(size);
  const order = [];
  for (let i = 0; i < r; i++)
    for (let j = 0; j < c; j++) {
      const x = ground[i][j];
      const u = (i + 1) * w + j + 1;
      if (x === "D") order.push(u);
      else if (x !== ".") need[u] = Number(x);
    }
  for (let head = 0; head < order.length; head++) {
    const u = order[head];
    for (const v of [u - w, u - 1, u + 1, u + w]) {
      if (need[v] && ++seen[v] === need[v]) {
        minute[v] = minute[u] + 1;
        order.push(v);
      }
    }
  }
  return [order.length, order.length ? minute[order[order.length - 1]] : 0];
}

console.log(danceFloor(data.slice(2, 2 + Number(data[0]))).join(" "));
