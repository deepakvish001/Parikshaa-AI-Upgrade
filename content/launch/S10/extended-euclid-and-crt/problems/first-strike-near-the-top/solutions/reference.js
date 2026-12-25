const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// m, v, w are BigInt. Return [k, mark]: the first strike k >= 1 with the hand within w marks of 0.
function nearTop(m, v, w) {
  let far = m, near = v, before = 0n, now = 1n;
  while (near > w) {
    const q = far / near;
    [far,near] = [near, far - q * near];
    [before, now] = [now, before - q * now];
  }
  return now > 0n ? [now, near] : [-now, (m - near) % m];
}

const out = [];
for (let c = 0; c < Number(data[0]); c++) {
  const [m, v, w] = [1, 2, 3].map((i) => BigInt(data[3 * c + i]));
  out.push(nearTop(m, v, w).join(" "));
}
console.log(out.join("\n"));
