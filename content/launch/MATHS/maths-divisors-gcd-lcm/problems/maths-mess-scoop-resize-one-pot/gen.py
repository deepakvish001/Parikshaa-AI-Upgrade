import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
if kind == "rand":
    a = [rng.randint(1, 30) for _ in range(n)]
elif kind == "one":
    g = rng.randint(2, 9)
    a = [g * rng.randint(1, 6) for _ in range(n)]
    a[rng.randrange(n)] = rng.randint(1, 60)
elif kind == "same":
    a = [rng.randint(1, 20)] * n
elif kind == "near":
    g = rng.randint(300000000, 900000000)
    a = [g] * n
    a[rng.randrange(n)] = rng.randint(1, 10**9)
elif kind == "big":
    g = rng.choice([720720, 999983, 2**20])
    a = [g * rng.randint(1, 10**9 // g) for _ in range(n)]
    a[rng.randrange(n)] = rng.randint(1, 10**9)
elif kind == "chain":
    a = [2**29] * n
    a[rng.randrange(n)] = rng.randint(1, 10**9)
    a[rng.randrange(n)] = 3 * 2**28
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
print(n)
print(*a)
