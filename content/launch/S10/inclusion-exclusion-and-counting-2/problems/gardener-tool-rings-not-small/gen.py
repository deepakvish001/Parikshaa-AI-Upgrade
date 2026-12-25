import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "two", "one", "half", "over", "three"):
    n = rng.randint(1, 8)
    L = rng.randint(1, 8)
    if kind == "two":
        n, L = rng.randint(2, 8), 2
    elif kind == "one":
        L = 1
    elif kind == "half":
        n = rng.randint(4, 8)
        L = rng.choice([n // 2, n // 2 + 1])
    elif kind == "over":
        n = rng.randint(1, 6)
        L = n + rng.randint(0, 2)
    elif kind == "three":
        n, L = rng.randint(3, 8), rng.choice([3, 4])
else:
    n = 10**6 - rng.randint(0, 100)
    if kind == "derange":
        L = 2
    elif kind == "small":
        L = rng.randint(3, 6)
    elif kind == "root":
        L = 1000 + rng.randint(0, 50)
    elif kind == "single":
        L = n // 2 + rng.randint(1, 100)
    else:
        L = rng.randint(100, 500)
print(n, L)
