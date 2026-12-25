import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kt, qt, v, top, kind = A[1], A[2], A[3], A[4], A[5]
k, q = rng.randint(1, kt), rng.randint(1, qt)
ways = [[rng.randint(0, v) for _ in range(k)] for _ in range(k)]
if kind == "sparse":
    ways = [[x if rng.random() < 0.25 else 0 for x in row] for row in ways]
elif kind == "cycle":
    ways = [[1 if j == (i + 1) % k else 0 for j in range(k)] for i in range(k)]
elif kind in ("max", "full"):
    k, q = kt, qt
    ways = [[v - rng.randint(0, 9) for _ in range(k)] for _ in range(k)]
elif kind == "oneway":
    ways = [[rng.randint(0, v) if j > i else 0 for j in range(k)] for i in range(k)]
print(k, q)
for row in ways:
    print(*row)
for _ in range(q):
    s, t = rng.randint(1, k), rng.randint(1, k)
    hi = rng.randint(0, top)
    lo = rng.randint(0, hi)
    if kind == "max":
        hi, lo = 2**59 - 1 - rng.randint(0, 3), 2**59 - rng.randint(4, 9)
    elif kind == "full":
        hi, lo = top - rng.randint(0, 9), 0
    elif kind == "point":
        lo = hi
    elif kind == "zero":
        lo = 0
    print(s, t, lo, hi)
