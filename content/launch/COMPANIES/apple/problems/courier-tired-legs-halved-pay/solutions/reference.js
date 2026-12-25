const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// v: the pays in the order the orders arrive. Return the largest total.
function bestEarning(v) {
  const top = 30;
  let dp = new Array(top + 1).fill(-1);
  let nw = new Array(top + 1).fill(-1);
  dp[0] = 0;
  for (const pay of v) {
    nw.fill(-1);
    for (let t = 0; t <= top; t++) {
      if (dp[t] < 0) continue;
      const down = t ? t - 1 : 0;
      if (dp[t] > nw[down]) nw[down] = dp[t];
      if (t < top && dp[t] + (pay >> t) > nw[t + 1]) nw[t + 1] = dp[t] + (pay >> t);
    }
    [dp, nw] = [nw, dp];
  }
  return Math.max(0, ...dp);
}

console.log(String(bestEarning(data.slice(1))));
