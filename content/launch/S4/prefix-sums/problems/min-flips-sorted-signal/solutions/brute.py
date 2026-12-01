import sys

# Plainly correct: try every cut c from 0 to n, and count by hand the '1' to repaint on the
# left and the '0' to repaint on the right.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n, s = int(data[1 + 2 * k]), data[2 + 2 * k]
    best = None
    for c in range(n + 1):
        cost = s[:c].count("1") + s[c:].count("0")
        if best is None or cost < best:
            best = cost
    out.append(best)
print("\n".join(map(str, out)))
