const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countShows(d, lo, hi) {
  const mod = 1000000007;
  const top = 2000;
  let ways = new Array(top + 1).fill(0);
  for (let v = lo[0]; v <= hi[0]; v++) ways[v] = 1;
  const pre = new Array(top + 1).fill(0);
  for (let i = 1; i < lo.length; i++) {
    let run = 0;
    for (let v = 0; v <= top; v++) {
      run = (run + ways[v]) % mod;
      pre[v] = run;
    }
    const cur = new Array(top + 1).fill(0);
    for (let v = lo[i]; v <= hi[i]; v++) {
      let value = run;
      if (d > 0) {
        value = v >= d ? pre[v - d] : 0;
        if (v + d <= top) value += run - pre[v + d - 1] + mod;
      }
      cur[v] = value % mod;
    }
    ways = cur;
  }
  return ways.reduce((a, b) => (a + b) % mod, 0);
}

const lo = [];
const hi = [];
for (let i = 0; i < data[0]; i++) {
  lo.push(data[2 + 2 * i]);
  hi.push(data[3 + 2 * i]);
}
console.log(countShows(data[1], lo, hi));
