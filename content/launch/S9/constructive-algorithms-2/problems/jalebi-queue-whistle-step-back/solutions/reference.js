const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queue lists the tokens from front to back. Return one group string per whistle.
function whistlePlan(n, queue) {
  const place = new Int32Array(n + 1);
  const block = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) place[queue[i]] = i;
  for (let v = 2; v <= n; v++) block[v] = block[v - 1] + (place[v] < place[v - 1] ? 1 : 0);
  const plan = [];
  for (let bit = 0; block[n] >> bit; bit++) {
    const group = new Array(n);
    for (let v = 1; v <= n; v++) group[v - 1] = (block[v] >> bit) & 1 ? "1" : "0";
    plan.push(group.join(""));
  }
  return plan;
}

const n = data[0];
const plan = whistlePlan(n, data.slice(1));
console.log([plan.length, ...plan].join("\n"));
