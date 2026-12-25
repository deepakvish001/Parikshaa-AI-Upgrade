import random
import sys

# Args: seed n w kind. kind: rand, wide (weight 1, huge range), light (weights 1 to 3),
# exact (lo equals hi), nearw (the smallest batch already weighs about w).
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, w, kind = A[1], A[2], A[3]
print(n, w)
for _ in range(n):
    if kind == "wide":
        print(1, 1, 10**4)
    elif kind == "light":
        print(rng.randint(1, 3), rng.randint(1, 3), 10**4)
    elif kind == "exact":
        lo = rng.randint(1, 5)
        print(rng.randint(1, 20), lo, lo)
    elif kind == "nearw":
        size = rng.randint(1, 200)
        print(size, max(1, w // size - rng.randint(0, 3)), 10**4)
    else:
        size = rng.randint(1, max(1, w // 2))
        lo = rng.randint(1, 4)
        print(size, lo, lo + rng.randint(0, 5))
