const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// 26 boxes: box 0 counts 'a', box 1 counts 'b', and so on.
function letterCounts(w) {
  const count = new Array(26).fill(0);
  for (let i = 0; i < w.length; i++) count[w.charCodeAt(i) - 97]++;
  return count.join(",");
}

function countAnagramPairs(words) {
  const sigs = words.map(letterCounts);
  let pairs = 0;
  for (let i = 0; i < sigs.length; i++) {
    for (let j = i + 1; j < sigs.length; j++) {
      if (sigs[i] === sigs[j]) pairs++;
    }
  }
  return pairs;
}

const n = Number(data[0]);
console.log(String(countAnagramPairs(data.slice(1, n + 1))));
