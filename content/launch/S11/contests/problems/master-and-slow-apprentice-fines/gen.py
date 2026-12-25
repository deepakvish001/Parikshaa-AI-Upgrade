import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
k = rng.randint(1, 4)
rows = []
for i in range(n):
    t = rng.randint(1, top)
    w = rng.randint(1, top)
    if kind == "ratio":
        w = t
    elif kind == "twin":
        k = 1
    elif kind == "slow":
        k = 10
    elif kind == "lure":
        t = rng.choice([1, top])
        w = rng.choice([1, top, top * 3])
    elif kind == "heavy":
        t = rng.randint(max(1, top - 3), top)
        w = rng.randint(9990, 10000)
        k = 10
    elif kind == "huge":
        t = top
        w = 10000
        k = 10
    elif kind == "wide":
        w = rng.randint(1, 10000)
    rows.append((t, w))
print(n, k)
for row in rows:
    print(*row)
