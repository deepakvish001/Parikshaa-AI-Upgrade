import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

rows, cols, kind, walls, fires = A[1], A[2], A[3], A[4], A[5]
g = [["." for _ in range(cols)] for _ in range(rows)]
cells = [(i, j) for i in range(rows) for j in range(cols)]


def put(pos, ch):
    g[pos[0]][pos[1]] = ch


if kind in ("random", "apart"):
    for i, j in cells:
        if rng.randrange(100) < walls:
            g[i][j] = "#"
    free = [(i, j) for i, j in cells if g[i][j] == "."]
    while len(free) < 3:
        p = rng.choice(cells)
        if p not in free:
            put(p, ".")
            free.append(p)
    if kind == "apart":
        free.sort(key=lambda p: (p[0] + p[1], p))
        k = max(1, len(free) // 5)
        start = rng.choice(free[:k])
        goal = rng.choice([p for p in free[-k:] if p != start] or [p for p in free if p != start])
    else:
        start, goal = rng.sample(free, 2)
    put(start, "S")
    put(goal, "E")
    rest = [p for p in free if p != start and p != goal]
    for p in rng.sample(rest, min(fires, len(rest))):
        put(p, "F")
elif kind in ("snake", "walled"):
    for j in range(1, cols, 2):
        for i in range(rows):
            g[i][j] = "#"
        g[0 if (j // 2) % 2 else rows - 1][j] = "."
    put((rows // 2, 0), "S")
    put((rows // 2 + 1, 0), "E")
    last = (cols - 1) // 2 * 2
    put((0 if (last // 2) % 2 == 0 else rows - 1, last), "F")
    if kind == "walled":
        for i in range(rows):
            g[i][1] = "#"
elif kind == "longfuse":
    half = cols // 2
    for i in range(rows):
        g[i][half] = "#"
    for k, j in enumerate(range(half + 2, cols, 2)):
        for i in range(rows):
            g[i][j] = "#"
        g[rows - 1 if k % 2 == 0 else 0][j] = "."
    g[0][half] = "."
    put((rows - 1, 0), "S")
    put((rows - 1 - rng.randrange(3), half - 1), "E")
    end = cols - 1 if g[0][cols - 1] == "." else cols - 2
    gaps = len(range(half + 2, cols, 2))
    put((rows - 1 if gaps % 2 == 0 else 0, end), "F")
    for i in range(rows):
        for j in range(1, half - 1):
            if g[i][j] == "." and rng.randrange(100) < walls and i not in (0, rows - 1):
                g[i][j] = "#"
elif kind == "behind":
    put((0, 1), "S")
    put((0, cols - 1), "E")
    put((rows - 1, 0), "F")
    for i in range(1, rows - 1):
        for j in range(cols):
            if rng.randrange(100) < walls and j != 0:
                g[i][j] = "#"
print(rows, cols)
for row in g:
    print("".join(row))
