import sys

# Plainly correct: try k = 0, 1, 2, ... and stop at the first k with a * 2^k >= b.
# Python integers never overflow, and k never passes 60.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for i in range(t):
    a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    k = 0
    while a * 2 ** k < b:
        k += 1
    lines.append(str(k))
print("\n".join(lines))
