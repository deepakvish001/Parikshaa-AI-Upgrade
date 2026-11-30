import sys

sys.setrecursionlimit(10000)

# Brute force: follow every path from S that never visits a cell twice, with no pruning,
# and keep the longest one that reaches E.
data = sys.stdin.read().split()
t = int(data[0])
k = 1
out = []
for _ in range(t):
    r, c = int(data[k]), int(data[k + 1])
    rows = data[k + 2:k + 2 + r]
    k += 2 + r
    grid = [list(row) for row in rows]
    for i in range(r):
        for j in range(c):
            if grid[i][j] == "S":
                si, sj = i, j
    best = -1

    def dfs(i, j, length):
        global best
        if grid[i][j] == "E":
            best = max(best, length)
            return
        saved = grid[i][j]
        grid[i][j] = "#"
        for x, y in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)):
            if 0 <= x < r and 0 <= y < c and grid[x][y] != "#":
                dfs(x, y, length + 1)
        grid[i][j] = saved

    dfs(si, sj, 1)
    out.append(str(best))
print("\n".join(out))
