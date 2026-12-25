import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, g, c, kind = A[1], A[2], A[3], A[4]
left = 20000
print(t)
for _ in range(t):
    limit = 1000 if kind == "top" else rng.randint(1, 8 if kind == "small" else 1000)
    groups = g if kind in ("many", "top") else rng.randint(0, g)
    print(limit, groups)
    for _ in range(groups):
        k = c if kind == "top" else rng.randint(0, c)
        k = min(k, left)
        left -= k
        if kind == "edge":
            ws = [min(1000, max(1, limit + rng.randint(-1, 1))) for _ in range(k)]
        elif kind == "top":
            ws = [1000] * k
        else:
            ws = [rng.randint(1, 10 if kind == "small" else 1000) for _ in range(k)]
        print(k, *ws)
