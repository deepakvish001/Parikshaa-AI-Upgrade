import sys

# Plainly correct and independent of the binary search: guess the root with floating point, then
# fix the guess with exact integer steps, so rounding cannot make it wrong.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for t in data[1:1 + q]:
    x = int(t)
    s = abs(x)
    r = int(round(s ** (1.0 / 3)))
    while r > 0 and r ** 3 > s:
        r -= 1
    while (r + 1) ** 3 <= s:
        r += 1
    out.append(str(r if x >= 0 else -r) if r ** 3 == s else "NO")
print("\n".join(out))
