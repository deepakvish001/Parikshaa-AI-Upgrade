const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return a string with 'Y' or 'N' for each word.
function hiddenWords(banner, words) {
  const where = {};
  for (let i = 0; i < banner.length; i++) {
    (where[banner[i]] = where[banner[i]] || []).push(i);
  }
  let answer = "";
  for (const word of words) {
    let last = -1;
    let found = "Y";
    for (const ch of word) {
      const spots = where[ch] || [];
      let lo = 0;
      let hi = spots.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (spots[mid] > last) hi = mid;
        else lo = mid + 1;
      }
      if (lo === spots.length) {
        found = "N";
        break;
      }
      last = spots[lo];
    }
    answer += found;
  }
  return answer;
}

console.log(hiddenWords(data[0], data.slice(2)));
