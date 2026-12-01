const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Strike out exactly k digits of s so that the digits left, read in order, make the
// smallest number. Leading zeros are dropped; nothing left (or only zeros) is "0".
function smallestAfterStrike(s, k) {
  const st = []; // the digits we keep so far; while strikes are left, they never go down
  for (const c of s) {
    while (k > 0 && st.length > 0 && st[st.length - 1] > c) { // strike a bigger digit before a smaller one
      st.pop();
      k--;
    }
    st.push(c);
  }
  if (k > 0) st.length -= k; // digits never go down: the last k are the biggest
  let first = 0;
  while (first < st.length && st[first] === "0") first++;
  if (first === st.length) return "0";
  return st.slice(first).join("");
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(smallestAfterStrike(data[1 + 2 * q], Number(data[2 + 2 * q])));
}
process.stdout.write(out.join("\n") + "\n");
