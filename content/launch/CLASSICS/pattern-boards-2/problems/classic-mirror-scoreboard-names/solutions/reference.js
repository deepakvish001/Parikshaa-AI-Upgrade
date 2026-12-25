const s = require("fs").readFileSync(0, "utf8").trim();

// Return every different palindrome that uses all letters of s.
function listPalindromes(s) {
  const left = new Array(26).fill(0);
  for (const ch of s) left[ch.charCodeAt(0) - 97]++;
  let middle = "";
  let odd = 0;
  for (let c = 0; c < 26; c++) {
    if (left[c] % 2) {
      odd++;
      middle = String.fromCharCode(97 + c);
    }
    left[c] >>= 1;
  }
  const found = [];
  if (odd > 1) return found;
  const size = s.length >> 1;
  const half = [];
  const fill = () => {
    if (half.length === size) {
      found.push(half.join("") + middle + half.slice().reverse().join(""));
      return;
    }
    for (let c = 0; c < 26; c++) {
      if (!left[c]) continue;
      left[c]--;
      half.push(String.fromCharCode(97 + c));
      fill();
      half.pop();
      left[c]++;
    }
  };
  fill();
  return found;
}

const found = listPalindromes(s);
console.log(found.length ? found.join("\n") : "none");
