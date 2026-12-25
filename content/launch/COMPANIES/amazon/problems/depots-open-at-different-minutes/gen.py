import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3] if len(A) > 3 else "random"
R, C = A[1], A[2]
n = R * C
if kind == "snake":
    g = [["."] * C for _ in range(R)]
    for i in range(1, R, 2):
        g[i] = ["#"] * C
        g[i][C - 1 if i % 4 == 1 else 0] = "."
else:
    p = {"open": 0.0, "walls": 0.4}.get(kind, 0.2)
    g = [["#" if rng.random() < p else "." for _ in range(C)] for _ in range(R)]
cells = [(i, j) for i in range(R) for j in range(C) if g[i][j] == "."]
if not cells:
    g[0][0] = "."
    cells = [(0, 0)]
if n <= 100:
    k = rng.randint(1, min(len(cells), 6))
else:
    k = min(len(cells), 20000 if kind in ("many", "open", "late") else rng.randint(2, 200))
ds = rng.sample(cells, k)
if kind == "zero":
    ts = [0] * k
elif kind == "huge":
    ts = [rng.choice([0, 10**9 - 1, 10**9]) for _ in range(k)]
elif kind == "late":
    ts = [10**9 - (i % 3) for i in range(k)]
elif n <= 100:
    ts = [rng.randint(0, 4) for _ in range(k)]
else:
    ts = [rng.randint(0, 300) for _ in range(k)]
print(R, C, k)
for row in g:
    print("".join(row))
for (i, j), t in zip(ds, ts):
    print(i + 1, j + 1, t)
