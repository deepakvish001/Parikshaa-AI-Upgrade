const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return weight * rate cut to two decimals, as text.
function billAmount(weight, rate) {
  const [aWhole, aPart = ""] = weight.split(".");
  const [bWhole, bPart = ""] = rate.split(".");
  const decimals = aPart.length + bPart.length;
  let text = (BigInt(aWhole + aPart) * BigInt(bWhole + bPart)).toString();
  if (decimals < 2) text += "0".repeat(2 - decimals);
  else text = text.slice(0, Math.max(0, text.length - (decimals - 2)));
  text = text.replace(/^0+/, "").padStart(3, "0");
  return text.slice(0, -2) + "." + text.slice(-2);
}

console.log(billAmount(data[0], data[1]));
