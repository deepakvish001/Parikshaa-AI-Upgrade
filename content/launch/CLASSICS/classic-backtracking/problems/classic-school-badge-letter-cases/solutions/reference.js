const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return every case variant of s (digits fixed), in dictionary order.
function badgeCases(s) {
  const codes = [];
  const go = (i, path) => {
    if (i === s.length) {
      codes.push(path);
      return;
    }
    const c = s[i];
    if (c >= "0" && c <= "9") go(i + 1, path + c);
    else {
      go(i + 1, path + c.toUpperCase());
      go(i + 1, path + c.toLowerCase());
    }
  };
  go(0, "");
  return codes;
}

console.log(badgeCases(data[0]).join("\n"));
