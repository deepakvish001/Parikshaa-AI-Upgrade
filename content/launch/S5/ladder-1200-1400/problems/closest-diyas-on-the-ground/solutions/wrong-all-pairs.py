import sys

# Slow: checks every pair of diyas. Correct, but 40000 diyas make about 800 million pairs.
data = sys.stdin.buffer.read().split()
n = int(data[0])
xs = [int(data[1 + 2 * i]) for i in range(n)]
ys = [int(data[2 + 2 * i]) for i in range(n)]
best = None
for i in range(n):
    xi, yi = xs[i], ys[i]
    for j in range(i + 1, n):
        dx = xi - xs[j]
        dy = yi - ys[j]
        d = dx * dx + dy * dy
        if best is None or d < best:
            best = d
print(best)
