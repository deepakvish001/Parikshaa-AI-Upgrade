const s = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0)[0];
const MOD = 1000000007;

function boxValue(s) {
  // st[k] is the value collected inside the k-th box that is still open; st[0] is the table.
  // Every value is below MOD, so 2 * value stays below 2^31 + ... well below 2^53: Numbers are exact.
  const st = [0];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") {
      st.push(0);
    } else {
      const inside = st.pop();
      const val = s[i - 1] === "(" ? 1 : (2 * inside) % MOD;
      st[st.length - 1] = (st[st.length - 1] + val) % MOD;
    }
  }
  return st[0];
}

process.stdout.write(String(boxValue(s)) + "\n");
