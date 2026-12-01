const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// done: the sum of the finished numbers; last: the number being written, with its sign.
// All values stay below 2^53, so Numbers are exact.
function build(i, done, last, s, T, rest, pow10, expr, found) {
  const n = s.length;
  // Base case: every digit is used, so last is finished too.
  if (i === n) {
    if (done + last === T) found.push(expr.join(""));
    return;
  }
  // Bound: whatever comes next changes done by at most |last| * 10^(n - i) + rest[i].
  if (Math.abs(T - done) > Math.abs(last) * pow10[n - i] + rest[i]) return;
  const d = s.charCodeAt(i) - 48;
  // Choice 1, nothing: the digit joins last. Not after a lone 0 (no leading zeros).
  if (last !== 0) {
    expr.push(s[i]);
    build(i + 1, done, last > 0 ? last * 10 + d : last * 10 - d, s, T, rest, pow10, expr, found);
    expr.pop();
  }
  // Choice 2, '+': last is finished, a new positive number starts.
  expr.push("+" + s[i]);
  build(i + 1, done + last, d, s, T, rest, pow10, expr, found);
  expr.pop();
  // Choice 3, '-': last is finished, a new negative number starts.
  expr.push("-" + s[i]);
  build(i + 1, done + last, -d, s, T, rest, pow10, expr, found);
  expr.pop();
}

function findExpressions(s, T) {
  const n = s.length;
  // rest[i] = the digits s[i..] read as one number; pow10[j] = 10^j.
  const rest = new Array(n + 1).fill(0);
  const pow10 = new Array(n + 1).fill(1);
  for (let j = 1; j <= n; j++) pow10[j] = pow10[j - 1] * 10;
  for (let i = n - 1; i >= 0; i--) rest[i] = (s.charCodeAt(i) - 48) * pow10[n - 1 - i] + rest[i + 1];
  const found = [];
  build(1, 0, s.charCodeAt(0) - 48, s, T, rest, pow10, [s[0]], found);
  return found;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const s = data[1 + 2 * q];
  const T = Number(data[2 + 2 * q]);
  const found = findExpressions(s, T);
  for (const e of found) out.push(e);
  out.push(String(found.length));
}
process.stdout.write(out.join("\n") + "\n");
