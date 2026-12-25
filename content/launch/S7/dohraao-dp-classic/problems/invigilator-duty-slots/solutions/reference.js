const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPay(m, e) {
  let free = 0, late = 0;
  for (let i = 0; i < m.length; i++) {
    const nfree = Math.max(free, late, free + m[i]);
    const nlate = Math.max(free, late) + e[i];
    free = nfree; late = nlate;
  }
  return Math.max(free, late);
}

const n = data[0];
console.log(bestPay(data.slice(1, n + 1), data.slice(n + 1)));
