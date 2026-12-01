import sys

# Plainly correct: Python ints never overflow, and str comparison is dictionary order.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for i in range(t):
    kind, x, y = data[1 + 3 * i: 4 + 3 * i]
    if kind == "num":
        lines.append(str(max(int(x), int(y))))
    else:
        lines.append(max(x, y))
print("\n".join(lines))
