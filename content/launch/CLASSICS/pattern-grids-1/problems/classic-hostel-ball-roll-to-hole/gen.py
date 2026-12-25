import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

h, w, density, kind = A[1], A[2], A[3], A[4]
if kind == "snake":
    grid = [["."] * w if r % 2 == 0 else ["#"] * w for r in range(h)]
    for r in range(1, h, 2):
        grid[r][w - 1 if r % 4 == 1 else 0] = "."
else:
    grid = [["#" if rng.randrange(100) < density else "." for c in range(w)] for r in range(h)]
free = [(r, c) for r in range(h) for c in range(w) if grid[r][c] == "."]
if not free:
    grid[0][0] = "."
    free = [(0, 0)]
start = rng.choice(free)


def stops(r, c):
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        a, b = r, c
        while 0 <= a + dr < h and 0 <= b + dc < w and grid[a + dr][b + dc] == ".":
            a, b = a + dr, b + dc
        yield a, b


order = [start]
seen = {start}
for r, c in order:
    for cell in stops(r, c):
        if cell not in seen:
            seen.add(cell)
            order.append(cell)
if kind == "reach":
    target = order[rng.randrange(len(order) // 2, len(order))]
elif kind in ("far", "snake"):
    target = order[-1]
elif kind == "never":
    rest = [cell for cell in free if cell not in seen]
    target = rng.choice(rest) if rest else order[-1]
else:
    target = rng.choice(free)
print(h, w)
for row in grid:
    print("".join(row))
print(start[0], start[1], target[0], target[1])
