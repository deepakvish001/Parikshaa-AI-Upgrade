import sys

# Brute force: try every rectangle (top, bottom, left, right) and count its blocked tiles
# with 2D prefix sums. O(n^2 * m^2): only for small grids.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
grid = data[2:2 + n]
P = [[0] * (m + 1) for _ in range(n + 1)]
for r in range(n):
    for c in range(m):
        P[r + 1][c + 1] = P[r][c + 1] + P[r + 1][c] - P[r][c] + (grid[r][c] == "#")
best = 0
for r1 in range(n):
    for r2 in range(r1, n):
        for c1 in range(m):
            for c2 in range(c1, m):
                blocked = P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]
                if blocked == 0:
                    best = max(best, (r2 - r1 + 1) * (c2 - c1 + 1))
print(best)
