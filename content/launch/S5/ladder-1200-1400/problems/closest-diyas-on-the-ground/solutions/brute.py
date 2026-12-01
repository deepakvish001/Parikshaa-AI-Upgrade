import sys

# Brute force: every pair, O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
pts = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
best = None
for i in range(n):
    for j in range(i + 1, n):
        dx = pts[i][0] - pts[j][0]
        dy = pts[i][1] - pts[j][1]
        d = dx * dx + dy * dy
        if best is None or d < best:
            best = d
print(best)
