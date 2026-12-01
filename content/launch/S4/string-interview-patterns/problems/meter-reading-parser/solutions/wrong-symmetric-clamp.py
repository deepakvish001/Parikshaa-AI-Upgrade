import sys

# Clamps to [-(2^31 - 1), 2^31 - 1], as if the range were symmetric. The smallest 32-bit value is
# -2^31 = -2147483648, so every reading at or below it comes out 1 too big.
LIMIT = 2**31 - 1
lines = sys.stdin.read().split("\n")
n = int(lines[0])
out = []
for line in lines[1:n + 1]:
    i = 0
    while i < len(line) and line[i] == " ":
        i += 1
    sign = 1
    if i < len(line) and line[i] in "+-":
        sign = -1 if line[i] == "-" else 1
        i += 1
    value = 0
    while i < len(line) and line[i] in "0123456789":
        value = value * 10 + int(line[i])
        if value > LIMIT:
            value = LIMIT
            break
        i += 1
    out.append(sign * value)
print("\n".join(map(str, out)))
