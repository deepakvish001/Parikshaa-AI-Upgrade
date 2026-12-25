const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fairStart(n, k, s) {
  let run = 0;
  for (let i = 0; i < n; i++) {
    run = s[i] === "R" ? 0 : run + 1;
    if (run === k) return i - k + 2;
  }
  return -1;
}

const out = [];
let at = 1;
for (let c = 0; c < Number(data[0]); c++, at += 3) {
  out.push(fairStart(Number(data[at]), Number(data[at + 1]), data[at + 2]));
}
console.log(out.join("\n"));
