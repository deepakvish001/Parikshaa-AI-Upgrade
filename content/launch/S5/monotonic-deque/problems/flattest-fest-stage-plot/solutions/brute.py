import sys

# Brute force: look at every cell of every a x b plot.
data = sys.stdin.read().split()
n, m, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
h = [[int(ch) for ch in data[4 + r]] for r in range(n)]
best = None
for r in range(n - a + 1):
    for c in range(m - b + 1):
        cells = [h[i][j] for i in range(r, r + a) for j in range(c, c + b)]
        spread = max(cells) - min(cells)
        if best is None or spread < best[0]:
            best = (spread, r + 1, c + 1)
print(*best)
