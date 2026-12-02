const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// Every total here is below 2 * 10^14, inside the exact range of a JavaScript number (2^53).
const CAP = 1e9;
const t = Number(data[0]);
const out = [];
for (let c = 1; c <= t; c++) {
  const n = Number(data[2 * c - 1]), s = Number(data[2 * c]);
  // The smallest total uses 1..n; the largest uses the n numbers just below the cap.
  const low = (n * (n + 1)) / 2;
  const high = n * CAP - (n * (n - 1)) / 2;
  if (s < low || s > high) {
    out.push("-1");
    continue;
  }
  // Start from 1..n and push the extra into the top tickets, each up to CAP - (n - i).
  const a = new Array(n + 1);
  for (let i = 1; i <= n; i++) a[i] = i;
  let extra = s - low;
  for (let i = n; extra > 0; i--) {
    const add = Math.min(extra, CAP - (n - i) - a[i]);
    a[i] += add;
    extra -= add;
  }
  out.push(a.slice(1).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
