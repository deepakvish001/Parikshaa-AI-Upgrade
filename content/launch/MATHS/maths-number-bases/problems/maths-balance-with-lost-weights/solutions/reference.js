const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lost has the lost exponents, w the parcel weights. Return the answers in order.
function nextWeights(lost, w) {
  const broken = new Array(36).fill(false);
  for (const e of lost) broken[e] = true;
  return w.map((x) => {
    const d = new Array(36).fill(0);
    let v = x;
    for (let j = 0; v > 0; j++) {
      let r = v % 3;
      if (r === 2) r = -1;
      d[j] = r;
      v = (v - r) / 3;
    }
    let top = -1;
    for (let k = 0; k < 31; k++) if (broken[k] && d[k] !== 0) top = k;
    if (top < 0) return x;
    let p = top;
    if (d[top] === -1) {
      d[p] = 0;
    } else {
      p = top + 1;
      while (broken[p] || d[p] === 1) p++;
      d[p]++;
    }
    for (let k = 0; k < p; k++) d[k] = broken[k] ? 0 : -1;
    let value = 0;
    let power = 1;
    for (let k = 0; k < 36; k++) {
      value += d[k] * power;
      power *= 3;
    }
    return value;
  });
}

const [m, t] = data;
console.log(nextWeights(data.slice(2, 2 + m), data.slice(2 + m, 2 + m + t)).join("\n"));
