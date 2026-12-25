const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// u[i] is the urgency of patient i + 1. Return the patient numbers in call order.
function callOrder(k, u) {
  const n = u.length;
  const byUrgency = u.map((_, i) => i).sort((a, b) => u[b] - u[a] || a - b);
  const called = new Uint8Array(n);
  const order = [];
  let first = 0;
  let top = 0;
  for (let t = 0; t < n; t++) {
    while (called[first]) first++;
    let who;
    if (t - first >= k) {
      who = first;
    } else {
      while (called[byUrgency[top]]) top++;
      who = byUrgency[top];
    }
    called[who] = 1;
    order.push(who + 1);
  }
  return order;
}

console.log(callOrder(data[1], data.slice(2, 2 + data[0])).join(" "));
