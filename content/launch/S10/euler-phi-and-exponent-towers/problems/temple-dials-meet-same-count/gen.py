import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, t, size, hi = A[1], A[2], A[3], A[4]
def size_for(base):
    if kind == "prime":
        while True:
            v = rng.randint(max(2, hi - 5000), hi)
            if all(v % p for p in range(2, int(v ** 0.5) + 1)):
                return v
    if kind == "power":
        return rng.choice([2 ** e for e in range(20) if 2 ** e <= hi])
    if kind == "close":
        return rng.randint(max(1, hi - 30), hi)
    if kind == "equal":
        return base
    if kind == "two":
        return rng.choice((base, hi))
    return rng.randint(1, hi)
print(t)
pool = [size_for(0) for _ in range(200)] if kind == "prime" else None
for i in range(t):
    base = rng.randint(1, hi)
    if pool is not None:
        print(size, *[rng.choice(pool) for _ in range(size)])
    else:
        print(size, *[size_for(base) for _ in range(size)])
