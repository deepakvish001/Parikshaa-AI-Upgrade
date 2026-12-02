import sys

# Plainly correct: write x as exactly 32 binary digits (leading zeros included), reverse the
# string, and read it back as a number.
data = sys.stdin.read().split()
q = int(data[0])
lines = []
for t in range(1, q + 1):
    x = int(data[t])
    digits = ""
    for i in range(31, -1, -1):
        digits += "1" if (x >> i) & 1 else "0"
    lines.append(str(int(digits[::-1], 2)))
print("\n".join(lines))
