import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

rows, cols, kind, walls = A[1], A[2], A[3], A[4]
g = [["." for _ in range(cols)] for _ in range(rows)]
cells = [(i, j) for i in range(rows) for j in range(cols)]
if kind in ("random", "inner", "sealed"):
    for i, j in cells:
        if rng.randrange(100) < walls:
            g[i][j] = "#"
if kind == "snake":
    # corridors two cells wide, joined at alternating ends
    for k, i in enumerate(range(2, rows - 1, 3)):
        for j in range(cols):
            g[i][j] = "#"
        gap = cols - 2 if k % 2 == 0 else 0
        g[i][gap] = "."
        g[i][gap + 1] = "."
if kind == "rooms":
    for j in range(3, cols - 1, 4):
        for i in range(rows):
            g[i][j] = "#"
        g[rng.randrange(rows)][j] = "."
free = [(i, j) for i, j in cells if g[i][j] == "."]
while len(free) < 3:
    i, j = rng.choice(cells)
    if (i, j) not in free:
        g[i][j] = "."
        free.append((i, j))
if kind == "sealed":
    goal = (rows - 1, cols - 1)
    for i, j in ((rows - 2, cols - 1), (rows - 1, cols - 2), (rows - 2, cols - 2)):
        g[i][j] = "#"
    g[goal[0]][goal[1]] = "."
    free = [(i, j) for i, j in cells if g[i][j] == "." and (i, j) != goal]
    man, crate = rng.sample([p for p in free if 0 < p[0] < rows - 3 and 0 < p[1] < cols - 3] or free, 2)
elif kind == "inner":
    inner = [p for p in free if 0 < p[0] < rows - 1 and 0 < p[1] < cols - 1]
    crate = rng.choice(inner or free)
    man, goal = rng.sample([p for p in free if p != crate], 2)
elif kind == "snake":
    man, crate, goal = (0, 0), (0, 1), (rows - 1, cols - 1 - rng.randrange(3))
    if rows % 3 == 0:
        goal = (rows - 2, goal[1])
elif kind == "open":
    man, crate, goal = (0, 0), (1, 1), (rows - 2 - rng.randrange(2), cols - 2 - rng.randrange(2))
else:
    man, crate, goal = rng.sample(free, 3)
for (i, j), ch in ((man, "S"), (crate, "B"), (goal, "T")):
    g[i][j] = ch
print(rows, cols)
for row in g:
    print("".join(row))
