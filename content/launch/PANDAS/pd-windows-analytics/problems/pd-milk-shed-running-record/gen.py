import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    m = n if kind == "big" or kind == "wide" or kind == "narrow" else rng.randint(1, n)
    k = {"one": 1, "all": m, "over": m + rng.randint(1, 3), "wide": max(1, m // 2), "narrow": 2}.get(kind, rng.randint(1, m))
    top = 2 if kind in ("one", "flat") else 100000 if kind in ("big", "wide", "narrow") else 20
    a = [rng.randint(0, top) for _ in range(m)]
    if kind == "down":
        a.sort(reverse=True)
    print(m, k)
    print(*a)
