const s = require("fs").readFileSync(0, "utf8").trim();

function times(a, b) {
  return ((a * ((b >>> 16) >>> 0)) % 1000000007 * 65536 + a * (b & 65535)) % 1000000007;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = times(b, b))
    if (e % 2 === 1) r = times(r, b);
  return r;
}

// Return [presses, ways], or null when the row can never be dark.
function darkPlan(s) {
  const n = s.length;
  const fact = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = times(fact[i - 1], i);
  let first = -1;
  let total = 0, divisor = 1, inside = 1;
  for (let i = 0; i < n; i++) {
    if (s[i] === "1") {
      if (first < 0) {
        first = i;
      } else {
        const length = i - first;
        total += length;
        divisor = times(divisor, fact[length]);
        inside = times(inside, power(2, length - 1));
        first = -1;
      }
    }
  }
  if (first >= 0) return null;
  return [total, times(times(fact[total], power(divisor, 1000000005)), inside)];
}

const answer = darkPlan(s);
console.log(answer === null ? "-1" : answer.join(" "));
