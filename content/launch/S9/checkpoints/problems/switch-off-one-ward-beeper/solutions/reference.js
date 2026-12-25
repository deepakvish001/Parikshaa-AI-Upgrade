const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the beep intervals. Return [machine number from 1, L / L'].
function bestSwitch(n, a) {
  const top = 1000001;
  const spf = new Int32Array(top);
  const first = new Int32Array(top);
  const second = new Int32Array(top);
  for (let i = 2; i < top; i++)
    if (!spf[i])
      for (let j = i; j < top; j += i)
        if (!spf[j]) spf[j] = i;
  for (let x of a) {
    while (x > 1) {
      const p = spf[x];
      let e = 0;
      while (x % p === 0) {
        x /= p;
        e++;
      }
      if (e > first[p]) {
        second[p] = first[p];
        first[p] = e;
      } else if (e > second[p]) {
        second[p] = e;
      }
    }
  }
  let machine = 1;
  let best = 1;
  for (let i = 0; i < n; i++) {
    let value = 1;
    for (let x = a[i]; x > 1; ) {
      const p = spf[x];
      let e = 0;
      while (x % p === 0) {
        x /= p;
        e++;
      }
      if (e === first[p]) for (let t = second[p]; t < e; t++) value *= p;
    }
    if (value > best) {
      machine = i + 1;
      best = value;
    }
  }
  return [machine, best];
}

console.log(bestSwitch(data[0], data.slice(1, 1 + data[0])).join(" "));
