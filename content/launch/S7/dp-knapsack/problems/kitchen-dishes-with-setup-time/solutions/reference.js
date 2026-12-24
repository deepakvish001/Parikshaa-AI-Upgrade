const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestEarning(n, M, setup, cook, pay) {
  const best = new Int32Array(M + 1);
  const use = new Int32Array(M + 1);
  for (let i = 0; i < n; i++) {
    const s = setup[i], t = cook[i];
    use.fill(-1);
    for (let time = t; time <= M; time++) {
      let top = use[time - t];
      if (time >= s + t && best[time - s - t] > top) top = best[time - s - t];
      if (top >= 0) use[time] = top + pay[i];
    }
    for (let time = 0; time <= M; time++) if (use[time] > best[time]) best[time] = use[time];
  }
  return best[M];
}

const n = data[0], M = data[1];
const setup = [], cook = [], pay = [];
for (let i = 0; i < n; i++) {
  setup.push(data[2 + 3 * i]);
  cook.push(data[3 + 3 * i]);
  pay.push(data[4 + 3 * i]);
}
console.log(bestEarning(n, M, setup, cook, pay));
