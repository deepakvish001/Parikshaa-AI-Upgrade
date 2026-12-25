import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
from functools import lru_cache


@lru_cache(None)
def total(o, c, n, d):
    if c == n:
        return 1
    r = 0
    if o < n and o - c < d:
        r += total(o + 1, c, n, d)
    if c < o:
        r += total(o, c + 1, n, d)
    return r


if kind == "pick":
    n, d = A[2], A[3]
else:
    n = rng.randint(1, A[2])
    d = {"any": rng.randint(1, n), "flat": 1, "full": n, "two": min(2, n), "almost": max(1, n - 1)}[kind]
assert total(0, 0, n, d) <= 20000
print(n, d)
