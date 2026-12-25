const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// bell has '0' or '1' for spot i + 1; paths are [u, v]. Return a string of W, L, D.
function judgeSpots(n, bell, paths) {
  const back = Array.from({ length: n }, () => []);
  const left = new Int32Array(n);
  for (const [u, v] of paths) {
    back[v - 1].push(u - 1);
    left[u - 1]++;
  }
  const res = new Array(n).fill("D");
  const order = [];
  for (let u = 0; u < n; u++) {
    if (left[u] === 0) {
      res[u] = "L";
      order.push(u);
    }
  }
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    const good = (res[v] === "W") === (bell[v] === "1");
    for (const u of back[v]) {
      left[u]--;
      if (res[u] === "D" && (good || left[u] === 0)) {
        res[u] = good ? "W" : "L";
        order.push(u);
      }
    }
  }
  return res.join("");
}

const n = Number(data[0]);
const paths = [];
for (let i = 0; i < Number(data[1]); i++) paths.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(judgeSpots(n, data[2], paths));
