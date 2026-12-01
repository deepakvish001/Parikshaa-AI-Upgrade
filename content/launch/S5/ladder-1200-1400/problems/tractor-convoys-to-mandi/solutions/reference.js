const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Products of a distance and a speed reach 10^18, beyond 2^53, so the comparison uses BigInt.
function convoys(D, tractors) {
  tractors.sort((a, b) => a[0] - b[0]); // the back of the road first; positions are below 2^53
  const st = []; // [dist, speed, size] as [BigInt, BigInt, Number]
  for (const [p, v] of tractors) {
    const d = BigInt(D - p);
    const bv = BigInt(v);
    let size = 1;
    while (st.length > 0 && st[st.length - 1][0] * bv <= d * st[st.length - 1][1]) {
      size += st[st.length - 1][2];
      st.pop();
    }
    st.push([d, bv, size]);
  }
  const sizes = [];
  for (let i = st.length - 1; i >= 0; i--) sizes.push(st[i][2]);
  return sizes;
}

const n = Number(data[0]), D = Number(data[1]);
const tractors = [];
for (let i = 0; i < n; i++) tractors.push([Number(data[2 + 2 * i]), Number(data[3 + 2 * i])]);
const sizes = convoys(D, tractors);
process.stdout.write(sizes.length + "\n" + sizes.join(" ") + "\n");
