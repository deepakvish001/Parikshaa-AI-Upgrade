import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind, hi_a, hi_m = A[1], A[2], A[3], A[4]
print(q)
for i in range(q):
    a, m = rng.randint(1, hi_a), rng.randint(1, hi_m)
    if kind == "shared":
        a = rng.choice((2, 3, 6, 4, 12))
        m = rng.choice((8, 16, 32, 64, 27, 81, 48, 72, 96, 40, 56)) if hi_m < 1000 else (2 ** rng.randint(10, 23)) * rng.choice((1, 3))
        m = min(m, 10**7)
    elif kind == "deep":
        m = hi_m - rng.randint(0, min(hi_m - 1, 200))
        a = rng.choice((2, 3, 5, 6, 14, 10**9, 999999999))
    elif kind == "one":
        a = rng.choice((1, 1, a))
        m = rng.choice((1, 2, m))
    elif kind == "multiple":
        a = m * rng.randint(1, max(1, hi_a // m)) if m <= hi_a else a
    elif kind == "exact":
        a, m = (2, 6, 14, 3, 12)[i % 5], hi_m
    elif kind == "smallbase":
        a = rng.choice((2, 3))
    print(a, m)
