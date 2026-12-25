const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// kind[i] is "+", "-" or "?" and num[i] is its number. Return the answers to the "?" lines in order.
function runRegister(q, kind, num) {
  const top = 100000;
  const size = new Int32Array(top + 1);
  const have = new Int32Array(top + 1);
  const found = [];
  for (let i = 0; i < q; i++) {
    const x = num[i];
    if (kind[i] !== "?") {
      const want = kind[i] === "+" ? 1 : 0;
      if (have[x] === want) continue;
      const step = want ? 1 : -1;
      let lo = 1;
      let hi = top;
      while (true) {
        const mid = (lo + hi) >> 1;
        size[mid] += step;
        if (x === mid) break;
        if (x < mid) hi = mid - 1;
        else lo = mid + 1;
      }
      have[x] = want;
    } else {
      let k = x;
      let answer = -1;
      let lo = 1;
      let hi = top;
      if (k <= size[(1 + top) >> 1]) {
        while (answer === -1) {
          const mid = (lo + hi) >> 1;
          const left = lo < mid ? size[(lo + mid - 1) >> 1] : 0;
          if (k <= left) {
            hi = mid - 1;
          } else if (have[mid] && k === left + 1) {
            answer = mid;
          } else {
            k -= left + have[mid];
            lo = mid + 1;
          }
        }
      }
      found.push(answer);
    }
  }
  return found;
}

const q = Number(data[0]);
const kind = [];
const num = [];
for (let i = 0; i < q; i++) {
  kind.push(data[1 + 2 * i]);
  num.push(Number(data[2 + 2 * i]));
}
console.log(runRegister(q, kind, num).join("\n"));
