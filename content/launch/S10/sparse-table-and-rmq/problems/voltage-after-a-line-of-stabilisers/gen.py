import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(n):
    if kind == "small":
        d = rng.randint(-3, 3)
        lo = rng.randint(0, 8)
        hi = rng.randint(lo, 8)
    elif kind == "open":
        d = rng.randint(-1000, 1000)
        lo, hi = 0, 10**6
    elif kind == "up":
        d = rng.randint(1, 1000)
        lo, hi = 0, 10**6
    elif kind == "narrow":
        d = rng.randint(-1000, 1000)
        lo = rng.randint(0, 3000)
        hi = lo + rng.randint(0, 3000)
    else:
        d = rng.randint(-50, 50)
        if rng.random() < (0.2 if n <= 50 else 0.002):
            lo = rng.randint(0, 5000)
            hi = lo + rng.randint(0, 100)
        else:
            lo, hi = 0, 10**6
    print(d, lo, hi)
for _ in range(q):
    if kind in ("open", "up", "rare") and n > 100:
        l = rng.randint(1, n // 10)
        r = rng.randint(n - n // 10, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
    v = rng.randint(0, 10) if kind == "small" else rng.randint(0, 10**6 if kind in ("open", "up") else 6000)
    print(min(l, r), max(l, r), v)
