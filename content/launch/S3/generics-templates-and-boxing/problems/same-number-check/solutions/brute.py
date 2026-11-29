import sys

# Plainly correct: subtract the two Python ints and check for 0.
data = sys.stdin.read().split()
n = int(data[0])
lines = []
for i in range(n):
    diff = int(data[1 + 2 * i]) - int(data[2 + 2 * i])
    lines.append("YES" if diff == 0 else "NO")
print("\n".join(lines))
