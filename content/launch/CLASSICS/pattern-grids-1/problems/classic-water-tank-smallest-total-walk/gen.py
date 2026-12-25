import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

rows, cols, kind, walls, count = A[1], A[2], A[3], A[4], A[5]
g = [["." for _ in range(cols)] for _ in range(rows)]
cells = [(i, j) for i in range(rows) for j in range(cols)]
for i, j in cells:
    if rng.randrange(100) < walls:
        g[i][j] = "#"
if kind == "split":
    for i in range(rows):
        g[i][cols // 2] = "#"
    if rng.randrange(2):
        g[rng.randrange(rows)][cols // 2] = "."
if kind == "snake":
    for k, i in enumerate(range(1, rows - 1, 2)):
        for j in range(cols):
            g[i][j] = "#"
        g[i][cols - 1 if k % 2 == 0 else 0] = "."
if kind == "row":
    for j in range(cols):
        g[rows // 2][j] = "H" if j % 3 and j < 60 else "."
free = [(i, j) for i, j in cells if g[i][j] != "H"]
count = max(1, min(count, len(free) - 1, 50 - sum(r.count("H") for r in g)))
if kind == "corners":
    free.sort(key=lambda p: min(p[0], rows - 1 - p[0]) + min(p[1], cols - 1 - p[1]))
    chosen = free[:count]
else:
    chosen = rng.sample(free, count)
for i, j in chosen:
    g[i][j] = "H"
print(rows, cols)
for row in g:
    print("".join(row))
