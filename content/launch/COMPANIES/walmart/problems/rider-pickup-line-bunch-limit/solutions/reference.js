const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// An event 0 serves; g > 0 is a rider of app g. Return the answers of the serves.
function serveOrder(c, events) {
  const bunches = [];
  const newest = new Map();
  const out = [];
  let front = 0;
  let rider = 0;
  for (const g of events) {
    if (g === 0) {
      if (front === bunches.length) {
        out.push(-1);
        continue;
      }
      const first = bunches[front];
      out.push(first.riders[first.at++]);
      if (first.at === first.riders.length) front++;
      continue;
    }
    rider++;
    const b = newest.get(g);
    const waiting = b ? b.riders.length - b.at : 0;
    if (waiting > 0 && waiting < c) {
      b.riders.push(rider);
    } else {
      const fresh = { riders: [rider], at: 0 };
      newest.set(g, fresh);
      bunches.push(fresh);
    }
  }
  return out;
}
console.log(serveOrder(data[1], data.slice(2)).join(" "));
