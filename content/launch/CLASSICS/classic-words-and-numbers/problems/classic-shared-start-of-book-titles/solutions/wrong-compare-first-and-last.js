const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the longest string that every word starts with ("" if none).
function commonStart(words) {
  const first = words[0];
  let keep = first.length;
  for (let i = words.length - 1; i > 0 && i === words.length - 1; i++) {
    let same = 0;
    while (same < keep && words[i][same] === first[same]) same++;
    keep = same;
  }
  return first.slice(0, keep);
}

const words = data.slice(1, 1 + Number(data[0]));
console.log(commonStart(words) || "NONE");
