const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest merges of neighbours that make runs a palindrome.
function fewestMerges(runs) {
  let i = 0;
  let j = runs.length - 1;
  let left = runs[i];
  let right = runs[j];
  let merges = 0;
  while (i < j) {
    if (left === right) {
      i++;
      j--;
      left = runs[i];
      right = runs[j];
    } else if (left < right) {
      left += runs[++i];
      merges++;
    } else {
      right += runs[--j];
      merges++;
    }
  }
  return merges;
}

console.log(fewestMerges(data.slice(1)));
