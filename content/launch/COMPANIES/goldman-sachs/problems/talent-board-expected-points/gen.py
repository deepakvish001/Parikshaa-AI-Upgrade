import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
k = rng.randint(1, n)
if kind == "same":
    score = [rng.randint(1, 10**9)] * n
elif kind == "two":
    score = [rng.choice([3, 7]) for _ in range(n)]
elif kind == "distinct":
    score = rng.sample(range(1, 10 * n + 1), n)
elif kind == "one":
    k = 1
    score = [rng.randint(1, 5) for _ in range(n)]
elif kind == "all":
    k = 10**5
    score = [rng.randint(1, 10**9) for _ in range(n)]
elif kind == "big":
    k = rng.randint(max(1, n // 3), n)
    score = [10**9 - rng.randint(0, 3) for _ in range(n)]
elif kind == "distinctbig":
    k = rng.randint(1, 100)
    score = rng.sample(range(1, 10**9), n)
elif kind == "half":
    k = n // 2 + 1
    score = sorted(rng.randint(1, 10**9) for _ in range(n))
else:
    score = [rng.randint(1, 6) for _ in range(n)]
print(n, k)
print(*score)
