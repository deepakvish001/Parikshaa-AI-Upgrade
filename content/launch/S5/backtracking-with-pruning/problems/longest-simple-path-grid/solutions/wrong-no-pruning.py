import sys

sys.setrecursionlimit(10000)

# Slow: walks every simple path from S with no pruning at all, and keeps the longest one that
# ends at E. Correct, but on an open block of 35 cells it makes about 17 million calls.
data = sys.stdin.read().split()
rows, cols = int(data[0]), int(data[1])
grid = data[2:2 + rows]
visited = [[False] * cols for _ in range(rows)]
best = -1
for r in range(rows):
    for c in range(cols):
        if grid[r][c] == 'S':
            sr, sc = r, c


def go(r, c, length):
    global best
    if grid[r][c] == 'E':
        best = max(best, length)
        return
    for dr, dc in ((1, 0), (0, -1), (0, 1), (-1, 0)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != '#' and not visited[nr][nc]:
            visited[nr][nc] = True
            go(nr, nc, length + 1)
            visited[nr][nc] = False


visited[sr][sc] = True
go(sr, sc, 1)
print(best)
