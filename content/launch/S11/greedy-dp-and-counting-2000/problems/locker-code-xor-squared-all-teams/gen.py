import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 2**30 - 1
if kind == "rand":
    v = [rng.randint(0, 15) for _ in range(n)]
    k = rng.randint(1, n)
elif kind == "same":
    v = [rng.randint(1, top)] * n
    k = rng.randint(1, n)
elif kind == "zero":
    v = [0] * n
    k = rng.randint(1, n)
elif kind == "two":
    x, y = rng.randint(0, top), rng.randint(0, top)
    v = [rng.choice([x, y]) for _ in range(n)]
    k = rng.randint(1, n)
elif kind == "powers":
    v = [1 << rng.randint(0, 29) for _ in range(n)]
    k = rng.randint(1, max(1, n // 2))
elif kind == "full":
    v = [rng.randint(0, top) for _ in range(n)]
    k = n
elif kind == "one":
    v = [rng.randint(0, top) for _ in range(n)]
    k = 1
elif kind == "ones":
    v = [top - rng.randint(0, 1) for _ in range(n)]
    k = n // 2 or 1
elif kind == "disjoint":
    v = [rng.choice([1, 2, 4, 8, 3, 12]) for _ in range(n)]
    k = rng.randint(1, n)
else:
    v = [rng.randint(0, top) for _ in range(n)]
    k = rng.randint(max(1, n // 3), max(1, 2 * n // 3))
print(n, k)
print(*v)
