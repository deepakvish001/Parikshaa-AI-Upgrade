const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const p = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) p[i] = Number(data[pos++]);
  const ans = new Int32Array(n + 1); // 0 = not seen yet
  for (let i = 1; i <= n; i++) {
    if (ans[i] === 0) {
      let length = 0, j = i;
      do {
        j = p[j];
        length++;
      } while (j !== i);
      j = i;
      while (ans[j] === 0) {
        ans[j] = length;
        j = p[j];
      }
    }
  }
  out.push(Array.from(ans.subarray(1)).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
