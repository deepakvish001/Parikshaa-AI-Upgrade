import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind, hi = A[1], A[2], A[3]
def one():
    if kind == "exact":
        return hi
    if kind == "any":
        return rng.randint(1, hi)
    if kind == "power":
        p = rng.choice((2, 2, 3, 5, 7))
        v = p
        while v * p <= hi and rng.random() < 0.85:
            v *= p
        return v
    if kind == "smooth":
        v = 1
        while True:
            p = rng.choice((2, 2, 2, 3, 3, 5, 7, 11))
            if v * p > hi:
                return v
            v *= p
    if kind == "prime":
        while True:
            v = rng.randint(max(2, hi - 3000), hi)
            if all(v % d for d in range(2, int(v ** 0.5) + 1)):
                return v
    if kind == "square":
        r = int(hi ** 0.5)
        v = rng.randint(max(1, r - 2000), r)
        return v * v
    return hi - rng.randint(0, min(hi - 1, 20))
print(q)
print(*[one() for _ in range(q)])
