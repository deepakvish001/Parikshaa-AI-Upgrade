import sys

# Reads every ring correctly but moves it the wrong way: each card goes k places back
# along the clockwise order, which is an anticlockwise turn.
data = sys.stdin.buffer.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
grid = [[int(data[3 + i * m + j]) for j in range(m)] for i in range(n)]
for t in range((min(n, m) + 1) // 2):
    top, left, bottom, right = t, t, n - 1 - t, m - 1 - t
    cells = [(top, j) for j in range(left, right + 1)]
    cells += [(i, right) for i in range(top + 1, bottom + 1)]
    if top < bottom:
        cells += [(bottom, j) for j in range(right - 1, left - 1, -1)]
    if left < right:
        cells += [(i, left) for i in range(bottom - 1, top, -1)]
    ring = [grid[i][j] for i, j in cells]
    L = len(ring)
    s = k % L
    moved = ring[s:] + ring[:s]   # the bug: this is new[p] = old[p + s]
    for p in range(L):
        i, j = cells[p]
        grid[i][j] = moved[p]
sys.stdout.write("\n".join(" ".join(map(str, row)) for row in grid) + "\n")
