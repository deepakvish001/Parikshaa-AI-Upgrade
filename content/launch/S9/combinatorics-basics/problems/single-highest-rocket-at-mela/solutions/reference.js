const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countSingleTop(a) {
  const M = 1000000007;
  const times = (x, y) => ((x * (y >>> 16)) % M * 65536 + x * (y & 65535)) % M;
  const power = (b, e) => {
    let r = 1;
    for (; e > 0; e >>= 1, b = times(b, b)) if (e & 1) r = times(r, b);
    return r;
  };
  let top = 0;
  for (const x of a) top = Math.max(top, x);
  const ends = new Int32Array(top + 1);
  for (const x of a) ends[x]++;
  let tall = a.length;
  let low = 1;
  let total = 0;
  for (let v = 1; v <= top; v++) {
    total = (total + times(times(tall, power(v - 1, tall - 1)), low)) % M;
    tall -= ends[v];
    low = times(low, power(v, ends[v]));
  }
  return total;
}

console.log(countSingleTop(data.slice(1)));
