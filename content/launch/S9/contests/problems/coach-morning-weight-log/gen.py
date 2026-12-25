import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**6
if kind == "fixed":
    a = b = lo = hi = rng.randint(1, 5)
elif kind in ("top", "bottom", "narrow"):
    lo = rng.randint(1, 5)
    hi = lo + (1 if kind == "narrow" else rng.randint(1, 4))
    a = rng.randint(lo, hi)
    b = hi if kind == "top" else lo if kind == "bottom" else rng.randint(lo, hi)
elif kind == "exact":
    a = rng.randint(1, big - n)
    b = a + n - 1
    if rng.random() < 0.5:
        a, b = b, a
    lo, hi = 1, big
elif kind == "high":
    lo, hi = big - 1, big
    a = hi
    b = hi if n % 2 == 1 else lo
else:
    lo = rng.randint(1, 4)
    hi = lo + rng.randint(0, 6)
    a, b = rng.randint(lo, hi), rng.randint(lo, hi)
print(n, a, b, lo, hi)
