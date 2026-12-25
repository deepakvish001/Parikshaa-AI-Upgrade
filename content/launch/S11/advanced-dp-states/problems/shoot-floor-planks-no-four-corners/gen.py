import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "open", "narrow"):
    h, w = rng.randint(1, 4), rng.randint(1, 6)
    if kind == "open":
        h, w = rng.choice([(3, 4), (4, 4), (4, 5), (2, 7), (5, 4)])
    if kind == "narrow":
        h, w = rng.choice([(1, 8), (8, 1), (2, 5), (5, 2), (3, 6)])
else:
    h, w = 9, 100
share = {"small": 0.2, "open": 0.0, "narrow": 0.1}.get(kind, 0.0)
g = [["." for _ in range(w)] for _ in range(h)]
for i in range(h):
    for j in range(w):
        if rng.random() < share:
            g[i][j] = "#"
if kind in ("pairs", "rooms"):
    for _ in range(rng.randint(3, 10) if kind == "pairs" else 2):
        i, j = rng.randrange(h), rng.randrange(w - 1)
        g[i][j] = g[i][j + 1] = "#"
if kind == "rooms":
    for j in range(9, w, 10):
        for i in range(h):
            g[i][j] = "#"
if kind == "walls":
    for j in range(rng.randint(4, 8), w, 9):
        for i in range(h):
            g[i][j] = "#"
if kind == "rows":
    g[rng.choice([2, 4, 6])] = ["#"] * w
if kind == "even":
    h = 8
    g = [["."] * w for _ in range(h)]
if kind == "strip":
    g[0] = ["#"] * w
print(h, w)
for row in g:
    print("".join(row))
