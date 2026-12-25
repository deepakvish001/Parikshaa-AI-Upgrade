const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// A number becomes letters and letters become a number, returned as a string.
function convert(token) {
  if (token[0] >= "0" && token[0] <= "9") {
    let left = Number(token);
    let out = "";
    while (left > 0 && out.length < 3) {
      left--;
      out = String.fromCharCode(65 + (left % 26)) + out;
      left = Math.floor(left / 26);
    }
    return out;
  }
  let value = 0;
  for (let i = 0; i < token.length; i++) value = value * 26 + token.charCodeAt(i) - 64;
  return String(value);
}

console.log(data.slice(1, 1 + Number(data[0])).map(convert).join("\n"));
