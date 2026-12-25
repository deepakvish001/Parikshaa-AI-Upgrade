import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, p = A[1], A[2]
kind = A[3]
if kind == "one":
    out = [rng.randint(1, 1000) for _ in range(m)]
else:
    out = [rng.randint(1, 1000) if rng.randrange(100) < p else 0 for _ in range(m)]
print(m)
print(*out)
