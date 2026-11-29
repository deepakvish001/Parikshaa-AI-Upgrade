const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// i is where the current run starts; j walks to the first letter that is different.
function compress(s) {
  const n = s.length;
  const r = [];
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && s[j] === s[i]) j++;
    r.push(s[i] + String(j - i));
    i = j;
  }
  return r.join("");
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(compress(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
