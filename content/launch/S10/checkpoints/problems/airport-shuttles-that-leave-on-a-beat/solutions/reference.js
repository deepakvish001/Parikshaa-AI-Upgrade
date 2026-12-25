const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// route j: period[j], stops routes[j], driving times rides[j]. Return the minute or -1.
function earliestArrival(n, period, routes, rides) {
  const spots = Array.from({ length: n + 1 }, () => []);
  const seatStop = [], seatLeg = [], seatOffset = [], seatPeriod = [];
  for (let j = 0; j < routes.length; j++) {
    let offset = 0;
    for (let i = 0; i < routes[j].length; i++) {
      const leg = i < rides[j].length ? rides[j][i] : 0;
      if (leg) spots[routes[j][i]].push(seatStop.length);
      seatStop.push(routes[j][i]);
      seatLeg.push(leg);
      seatOffset.push(offset);
      seatPeriod.push(period[j]);
      offset += leg;
    }
  }
  const dist = new Array(n + 1 + seatStop.length).fill(-1);
  const heap = [];
  function reach(node, when) {
    if (dist[node] >= 0 && when >= dist[node]) return;
    dist[node] = when;
    let i = heap.length;
    heap.push(null);
    while (i > 0 && heap[(i - 1) >> 1][0] > when) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = [when, node];
  }
  function take() {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let c = 2 * i + 1;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[c][0] >= last[0]) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    }
    return top;
  }
  reach(1, 0);
  while (heap.length) {
    const [now, node] = take();
    if (now !== dist[node]) continue;
    if (node === n) return now;
    if (node <= n) {
      for (const s of spots[node]) {
        const p = seatPeriod[s], o = seatOffset[s];
        const leaves = o + Math.ceil(Math.max(0, now - o) / p) * p;
        reach(n + 2 + s, leaves + seatLeg[s]);
      }
    } else {
      const s = node - n - 1;
      reach(seatStop[s], now);
      if (seatLeg[s]) reach(node + 1, now + seatLeg[s]);
    }
  }
  return -1;
}

const n = data[0], r = data[1];
const period = [], routes = [], rides = [];
let at = 2;
for (let j = 0; j < r; j++) {
  const p = data[at], k = data[at + 1];
  at += 2;
  period.push(p);
  routes.push(data.slice(at, at + k));
  at += k;
  rides.push(data.slice(at, at + k - 1));
  at += k - 1;
}
console.log(String(earliestArrival(n, period, routes, rides)));
