const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of deploys that get no blame.
function safeDeploys(deploys, alerts, w) {
  let quiet = 0;
  let j = 0;
  for (let i = 0; i < deploys.length; i++) {
    const d = deploys[i];
    while (j < alerts.length && alerts[j] < d) j++;
    const loud = j < alerts.length && alerts[j] - d <= w && (i + 1 === deploys.length || alerts[j] < deploys[i + 1]);
    if (!loud) quiet++;
  }
  return quiet;
}

const [n, m, w] = data;
console.log(safeDeploys(data.slice(3, 3 + n), data.slice(3 + n, 3 + n + m), w));
