const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return an array of at most K turns.
function stampRing(m, p, K) {
  const n = p.length;
  const rounds = 0;
  let x = 20011;
  while (true) {
    const done = new Uint8Array(m);
    const turns = [];
    for (let r = 0; r < rounds; r++) {
      x = (x * 48271) % 2147483647;
      const t = x % m;
      turns.push(t);
      for (const tooth of p) done[(tooth + t) % m] = 1;
    }
    let peg = 0;
    while (peg < m && done[peg]) peg++;
    while (peg < m && turns.length < K) {
      const t = (peg - p[n - 1] + m) % m;
      turns.push(t);
      for (const tooth of p) done[(tooth + t) % m] = 1;
      while (peg < m && done[peg]) peg++;
    }
    if (peg === m || turns.length === K) return turns;
  }
}

const turns = stampRing(data[0], data.slice(3), data[2]);
console.log(turns.length + "\n" + turns.join(" "));
