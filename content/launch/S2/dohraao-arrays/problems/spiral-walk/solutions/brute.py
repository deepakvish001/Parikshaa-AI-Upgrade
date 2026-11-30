import sys

# Brute force: walk cell by cell with a direction, and turn right when the next cell is outside the grid
# or already visited. Needs a visited grid of n * m flags.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m:2 + (r + 1) * m]] for r in range(n)]
seen = [[False] * m for _ in range(n)]
dr = [0, 1, 0, -1]
dc = [1, 0, -1, 0]
r, c, d = 0, 0, 0
order = []
for _ in range(n * m):
    order.append(g[r][c])
    seen[r][c] = True
    nr, nc = r + dr[d], c + dc[d]
    if not (0 <= nr < n and 0 <= nc < m) or seen[nr][nc]:
        d = (d + 1) % 4
        nr, nc = r + dr[d], c + dc[d]
    r, c = nr, nc
print(" ".join(map(str, order)))
