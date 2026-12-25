import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "dense", "pillars", "zero", "equal"):
    h, w = rng.randint(1, 4), rng.randint(1, 4)
else:
    h, w = 10, 100
if kind == "tall":
    h, w = 4, 3
if kind == "row":
    h, w = 1, rng.randint(1, 9)
share = {"pillars": 0.45, "holes": 0.15, "holes2": 0.35}.get(kind, 0.0 if kind in ("dense", "max", "equal", "tall", "row") else 0.2)
print(h, w)
for i in range(h):
    row = []
    for j in range(w):
        if kind == "zero":
            v = rng.choice([0, 0, 1])
        elif kind == "equal":
            v = 7
        elif kind == "max":
            v = 1000
        elif kind == "checker":
            v = 1000 if (i + j) % 2 == 0 else rng.randint(0, 3)
        else:
            v = rng.randint(0, 1000 if kind != "small" else 9)
        if rng.random() < share:
            v = -1
        row.append(v)
    print(*row)
