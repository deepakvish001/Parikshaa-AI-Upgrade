const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function printCost(s, a, b) {
  const n = s.length;
  const longest = new Int32Array(n);
  const same = new Int32Array(n + 1);
  const mirror = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    for (let k = 0; k < i; k++) {
      same[k] = s[i] === s[k] ? same[k + 1] + 1 : 0;
      longest[i] = Math.max(longest[i], Math.min(same[k], i - k));
    }
    for (let e = i; e >= 0; e--) {
      mirror[e] = s[i] === s[e] ? (e > 0 ? mirror[e - 1] : 0) + 1 : 0;
      if (e < i) longest[i] = Math.max(longest[i], Math.min(mirror[e], e + 1));
    }
    same[i] = same[i + 1] + 1;
  }
  const cost = new Array(n + 1).fill(0);
  let start = 0;
  for (let end = 1; end <= n; end++) {
    while (start < end && start + longest[start] < end) start++;
    let best = cost[end - 1] + a;
    if (start < end) best = Math.min(best, cost[start] + b);
    cost[end] = best;
  }
  return cost[n];
}

console.log(printCost(data[0], Number(data[1]), Number(data[2])));
