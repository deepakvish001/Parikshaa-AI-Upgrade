import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"small": 3, "max": 500, "zero": 0}.get(kind, 500)
print(n, q)
print(*[500 if kind == "max" else rng.randint(0, top) for _ in range(n)])
for _ in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    size = r - l + 1
    if kind == "max":
        l, r, k = 1, n, 1
    elif kind == "huge":
        k = 1000000000 - rng.randint(0, 5)
    elif kind == "exact":
        k = size
    elif kind == "near":
        k = max(1, size + rng.randint(-1, 1))
    elif kind == "one":
        k = 1
    else:
        k = rng.randint(1, n + 2)
    print(l, r, k)
