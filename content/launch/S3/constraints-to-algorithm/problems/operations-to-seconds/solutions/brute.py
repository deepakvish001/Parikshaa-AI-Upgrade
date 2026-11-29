import sys

# Plainly correct: Python integers never overflow, and (c + s - 1) // s rounds up.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for i in range(t):
    c, s = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    lines.append(str((c + s - 1) // s))
print("\n".join(lines))
