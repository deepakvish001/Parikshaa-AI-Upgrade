const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// key[0..n-1]. Return the number of blocks that open exactly one of the boxes a and b.
function oneBoxBlocks(n, a, b, key) {
  const basis = new Int32Array(30), seen = new Int32Array(30);
  let cancel = 0, total = 0;
  for (let r = 1; r <= n; r++) {
    let x = key[r - 1], where = r;
    while (x) {
      const h = 31 - Math.clz32(x);
      if (!basis[h]) {
        basis[h] = x;
        seen[h] = where;
        break;
      }
      if (seen[h] < where) {
        let t = basis[h];
        basis[h] = x;
        x = t;
        t = seen[h];
        seen[h] = where;
        where = t;
      }
      x ^= basis[h];
    }
    if (!x) cancel = Math.max(cancel, where);
    const ends = [a, b].map((target) => {
      let code = target, left = code ? r : cancel;
      while (code) {
        const h = 31 - Math.clz32(code);
        if (!basis[h]) return 0;
        code ^= basis[h];
        left = Math.min(left, seen[h]);
      }
      return left;
    });
    total += Math.abs(ends[0] - ends[1]);
  }
  return total;
}

console.log(String(oneBoxBlocks(data[0], data[1], data[2], data.slice(3))));
