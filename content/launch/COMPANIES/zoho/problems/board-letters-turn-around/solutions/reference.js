const s = require("fs").readFileSync(0, "utf8").trim();

// Return the repaired string.
function fixNotice(s) {
  const letters = [];
  const digits = [];
  for (const c of s) {
    if (c >= "a" && c <= "z") letters.push(c);
    else if (c >= "A" && c <= "Z") letters.push(String.fromCharCode(c.charCodeAt(0) + 32));
    else if (c >= "0" && c <= "9") digits.push(c);
  }
  const out = s.split("");
  for (let i = 0; i < out.length; i++) {
    const c = out[i];
    if (c >= "a" && c <= "z") out[i] = letters.pop();
    else if (c >= "A" && c <= "Z") out[i] = String.fromCharCode(letters.pop().charCodeAt(0) - 32);
    else if (c >= "0" && c <= "9") out[i] = digits.pop();
  }
  return out.join("");
}

console.log(fixNotice(s));
