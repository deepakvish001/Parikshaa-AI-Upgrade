import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind == "whole":
    n, k, lo, hi = 3000, 1000000, 3000, 3000
elif kind == "max":
    n, k, lo, hi = 3000, 1000000, 1, 3000
elif kind == "small":
    n = rng.randint(1, 8)
    k = rng.randint(1, 4)
    lo = rng.randint(1, min(3, n))
    hi = rng.randint(lo, n)
elif kind == "tight":
    n = rng.randint(2, 9)
    k = rng.randint(2, 3)
    lo = rng.randint(1, min(3, n))
    hi = min(n, lo + rng.randint(0, 1))
elif kind == "large":
    n = rng.randint(2500, 3000)
    k = rng.randint(2, 10**6)
    lo = rng.randint(1, 5)
    hi = rng.randint(n // 2, n)
elif kind == "full":
    n, k, lo, hi = 3000, rng.randint(10**6 - 100, 10**6), 1, 3000
elif kind == "two":
    n, k, lo, hi = 3000, 2, 1, 3000
else:
    n, k, lo = 3000, rng.randint(3, 10**6), rng.randint(1, 3)
    hi = lo + rng.randint(1, 3)
print(n, k, lo, hi)
