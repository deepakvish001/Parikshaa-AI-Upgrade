const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes[c] is a list of pairs [t, w], front first. Return one value for each c.
function leastLosses(lanes) {
  const time = [];
  const weight = [];
  const first = [0];
  const inside = [];
  for (const lane of lanes) {
    const low = time.length;
    let clock = 0;
    let loss = 0;
    for (let [t, w] of lane) {
      clock += t;
      loss += clock * w;
      while (time.length > low && weight[weight.length - 1] * t < w * time[time.length - 1]) {
        t += time.pop();
        w += weight.pop();
      }
      time.push(t);
      weight.push(w);
    }
    first.push(time.length);
    inside.push(loss);
  }
  const size = time.length;
  const order = Array.from({ length: size }, (_, i) => i);
  order.sort((x, y) => weight[y] * time[x] - weight[x] * time[y]);
  const rank = new Int32Array(size);
  order.forEach((i, p) => (rank[i] = p + 1));
  const times = new Float64Array(size + 1);
  const weights = new Float64Array(size + 1);
  let total = 0;
  let allWeight = 0;
  const answers = [];
  for (let c = 0; c < lanes.length; c++) {
    total += inside[c];
    for (let i = first[c]; i < first[c + 1]; i++) {
      let before = 0;
      let weightBefore = 0;
      for (let x = rank[i]; x > 0; x &= x - 1) {
        before += times[x];
        weightBefore += weights[x];
      }
      total += before * weight[i] + time[i] * (allWeight - weightBefore);
    }
    for (let i = first[c]; i < first[c + 1]; i++) {
      allWeight += weight[i];
      for (let x = rank[i]; x <= size; x += x & -x) {
        times[x] += time[i];
        weights[x] += weight[i];
      }
    }
    answers.push(total);
  }
  return answers;
}

const lanes = [];
let p = 1;
for (let c = 0; c < data[0]; c++) {
  const lane = [];
  const m = data[p++];
  for (let j = 0; j < m; j++, p += 2) lane.push([data[p], data[p + 1]]);
  lanes.push(lane);
}
console.log(leastLosses(lanes).join("\n"));
