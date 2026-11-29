# Walks the spiral for real on an n x n grid: go right, and turn clockwise (right, down, left, up) whenever
# the next cell is outside the grid or already filled. Then print the grid row by row.
import sys

n = int(sys.stdin.read().split()[0])
grid = [[0] * n for _ in range(n)]
di = [0, 1, 0, -1]
dj = [1, 0, -1, 0]
i, j, d = 0, 0, 0
for v in range(1, n * n + 1):
    grid[i][j] = v
    ni, nj = i + di[d], j + dj[d]
    if not (0 <= ni < n and 0 <= nj < n) or grid[ni][nj] != 0:
        d = (d + 1) % 4
        ni, nj = i + di[d], j + dj[d]
    i, j = ni, nj
for r in range(n):
    print(" ".join(str(x) for x in grid[r]))
