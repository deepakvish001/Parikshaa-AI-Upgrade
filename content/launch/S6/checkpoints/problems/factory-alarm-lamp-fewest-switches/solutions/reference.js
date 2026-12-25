const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// up[i] for i = 2..n; kind[0] is about part 1. Return [value, flips].
function fewestSwitches(n, up, kind) {
  const FAR = 1000000000;
  const total0 = new Int32Array(n + 1);
  const total1 = new Int32Array(n + 1);
  const least0 = new Int32Array(n + 1).fill(FAR);
  const least1 = new Int32Array(n + 1).fill(FAR);
  let zero = 0;
  let one = 0;
  for (let v = n; v >= 1; v--) {
    const c = kind[v - 1];
    if (c === "A") {
      zero = least0[v];
      one = total1[v];
    } else if (c === "O") {
      zero = total0[v];
      one = least1[v];
    } else {
      zero = c === "0" ? 0 : 1;
      one = 1 - zero;
    }
    if (v > 1) {
      const p = up[v];
      total0[p] += zero;
      total1[p] += one;
      least0[p] = Math.min(least0[p], zero);
      least1[p] = Math.min(least1[p], one);
    }
  }
  return zero === 0 ? [0, one] : [1, zero];
}

const n = Number(data[0]);
const up = [0, 0, ...data.slice(1, n).map(Number)];
console.log(fewestSwitches(n, up, data[n]).join(" "));
