const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// height[0] is field 1. Return the field number, or 0.
function firstHighField(height) {
  for (let field = 2; field <= height.length; field++) {
    if (height[field - 1] > height[Math.floor(field / 2) - 1]) return field;
  }
  return 0;
}

console.log(firstHighField(data.slice(1)));
