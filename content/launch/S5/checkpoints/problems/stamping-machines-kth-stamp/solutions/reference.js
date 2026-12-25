const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function earlier(a, b) {
  return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
}

function siftDown(h, i) {
  for (;;) {
    let c = 2 * i + 1;
    if (c >= h.length) return;
    if (c + 1 < h.length && earlier(h[c + 1], h[c])) c++;
    if (!earlier(h[c], h[i])) return;
    [h[i], h[c]] = [h[c], h[i]];
    i = c;
  }
}

// machines[i] is [a, d, g] of machine i + 1. Return [second, machine].
function kthStamp(k, machines) {
  const h = machines.map(([a, d, g], i) => [a, i + 1, d, g]);
  for (let i = (h.length >> 1) - 1; i >= 0; i--) siftDown(h, i);
  let time = 0;
  let who = 0;
  for (let step = 0; step < k; step++) {
    time = h[0][0];
    who = h[0][1];
    h[0][0] += h[0][2];
    h[0][2] += h[0][3];
    siftDown(h, 0);
  }
  return [time, who];
}

const [n, k] = data;
const machines = [];
for (let i = 0; i < n; i++) machines.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(kthStamp(k, machines).join(" "));
