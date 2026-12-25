import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, top, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = top if kind in ("full", "all", "none", "edge") else rng.randint(1, top)
    limit = rng.randint(1, 10)
    rate = rng.randint(1, 9)
    if kind == "all":
        limit, rate = 0, 1000
        days = arr(n, 999000, 1000000)
    elif kind == "none":
        limit = 1000000
        days = arr(n, 0, 1000000)
    elif kind == "edge":
        days = arr(n, limit - 1, limit + 1)
    else:
        days = arr(n, 0, 14)
    print(n, limit, rate)
    print(*days)
