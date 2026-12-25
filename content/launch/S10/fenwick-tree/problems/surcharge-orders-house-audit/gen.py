import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
print(n, m, q)
top = 10**6 if kind in ("big", "wide", "long") else 5
for _ in range(m):
    if kind in ("wide", "long", "big"):
        l, r = rng.randint(1, 1 + n // 50), n - rng.randint(0, n // 50)
    elif kind == "points":
        l = r = rng.randint(1, n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r, rng.randint(top - 2 if top > 5 else 1, top))
for _ in range(q):
    i = rng.randint(1, min(n, 2)) if kind == "samehouse" else rng.randint(1, n)
    if kind == "long":
        a, b = rng.randint(1, 1 + m // 50), m - rng.randint(0, m // 50)
    elif kind == "single":
        a = b = rng.randint(1, m)
    elif kind in ("wide", "big"):
        a, b = 1, m - rng.randint(0, m // 3)
    else:
        a, b = sorted((rng.randint(1, m), rng.randint(1, m)))
    print(i, a, b)
