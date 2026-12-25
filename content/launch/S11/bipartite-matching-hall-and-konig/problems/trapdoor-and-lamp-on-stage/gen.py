import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

h, w, kind = A[1], A[2], A[3]
g = [["."] * w for _ in range(h)]
if kind == "mats":
    holes = A[4]
    g = [["#"] * w for _ in range(h)]
    cells = [(r, c) for r in range(h) for c in range(w)]
    rng.shuffle(cells)
    for r, c in cells:
        if g[r][c] != "#" or rng.randint(1, 100) <= holes:
            continue
        near = [(r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)]
        near = [(x, y) for x, y in near if 0 <= x < h and 0 <= y < w and g[x][y] == "#"]
        if near:
            x, y = rng.choice(near)
            g[r][c] = g[x][y] = "."
elif kind == "random":
    holes = A[4]
    g = [["#" if rng.randint(1, 100) <= holes else "." for _ in range(w)] for _ in range(h)]
elif kind == "ladder":
    for r in range(h):
        for c in range(w):
            if r % 3 == 2:
                g[r][c] = "#"
elif kind == "comb":
    for r in range(1, h):
        for c in range(w):
            if c % 2 == 1:
                g[r][c] = "#"
    if h % 2 == 0:
        g[h - 1] = ["#"] * w
elif kind == "snake":
    for r in range(1, h, 2):
        g[r] = ["#"] * w
        g[r][w - 1 if r % 4 == 1 else 0] = "."
    if sum(row.count(".") for row in g) % 2 == 1:
        g[0][0] = "#"
elif kind == "blocked":
    g = [["#"] * w for _ in range(h)]
print(h, w)
for row in g:
    print("".join(row))
