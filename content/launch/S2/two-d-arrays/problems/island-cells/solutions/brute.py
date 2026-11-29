import sys

# Brute force: for every land cell, write out the four neighbour checks by hand with explicit
# bounds; then, for the border, test the cell's distance to each of the four edges.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = data[2:2 + n]
lone = border = 0
for r in range(n):
    for c in range(m):
        if g[r][c] != "#":
            continue
        up = r > 0 and g[r - 1][c] == "#"
        down = r < n - 1 and g[r + 1][c] == "#"
        left = c > 0 and g[r][c - 1] == "#"
        right = c < m - 1 and g[r][c + 1] == "#"
        if not (up or down or left or right):
            lone += 1
        if min(r, n - 1 - r, c, m - 1 - c) == 0:
            border += 1
print(lone, border)
