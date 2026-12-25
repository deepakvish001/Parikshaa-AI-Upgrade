const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestEarning(n, a, b, c, d, v) {
  const low = -1e18;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + v[i];
  const work = new Array(n + 1).fill(low);
  const rest = new Array(n + 1).fill(low);
  work[0] = rest[0] = 0;
  const qr = [], qw = [];
  let hr = 0, hw = 0;
  for (let i = 1; i <= n; i++) {
    let j = i - a;
    if (j >= 0 && rest[j] > low) {
      while (qr.length > hr && rest[qr[qr.length - 1]] - pre[qr[qr.length - 1]] <= rest[j] - pre[j]) qr.pop();
      qr.push(j);
    }
    while (qr.length > hr && qr[hr] < i - b) hr++;
    j = i - c;
    if (j >= 0 && work[j] > low) {
      while (qw.length > hw && work[qw[qw.length - 1]] <= work[j]) qw.pop();
      qw.push(j);
    }
    while (qw.length > hw && qw[hw] < i - d) hw++;
    if (qr.length > hr) work[i] = rest[qr[hr]] - pre[qr[hr]] + pre[i];
    if (qw.length > hw) rest[i] = work[qw[hw]];
  }
  return Math.max(work[n], rest[n], -1);
}

const [n, a, b, c, d] = data;
console.log(String(bestEarning(n, a, b, c, d, data.slice(5))));
